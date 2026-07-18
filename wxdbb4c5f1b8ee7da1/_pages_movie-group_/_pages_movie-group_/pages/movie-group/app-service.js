var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/movie-group/detail/index.json'] = {"navigationBarTitleText":"拼团详情","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/movie-group/list/index.json'] = {"navigationBarTitleText":"拼团活动","usingComponents":{"loading":"../../../components/loading/index","exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/movie-group/mine/index.json'] = {"navigationBarTitleText":"我的抽奖","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/movie-group/prize/index.json'] = {"navigationBarTitleText":"我的奖品","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/movie-group/detail/index.wxml"]=["./footer.wxml","./pages/movie-group/template/_button-dialog.wxml","./pages/movie-group/template/_group-subscribe.wxml","./pages/movie-group/template/_movie-card.wxml","./tpl/count-down.wxml",];__WXML_DEP__["./pages/movie-group/list/index.wxml"]=["./footer.wxml","./pages/movie-group/template/_button-dialog.wxml","./pages/movie-group/template/_movie-card.wxml",];__WXML_DEP__["./pages/movie-group/mine/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/movie-group/prize/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48 || [];
function gz$gwx48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_1)return __WXML_GLOBAL__.ops_cached.$gwx48_1
__WXML_GLOBAL__.ops_cached.$gwx48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buttonDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_1);return __WXML_GLOBAL__.ops_cached.$gwx48_1
}
function gz$gwx48_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_2)return __WXML_GLOBAL__.ops_cached.$gwx48_2
__WXML_GLOBAL__.ops_cached.$gwx48_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'groupSubscribe'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_2);return __WXML_GLOBAL__.ops_cached.$gwx48_2
}
function gz$gwx48_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_3)return __WXML_GLOBAL__.ops_cached.$gwx48_3
__WXML_GLOBAL__.ops_cached.$gwx48_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieBaseCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([3,'movie-content'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'src']],[[6],[[7],[3,'movie']],[3,'dur']]])
Z([3,'movieCard'])
Z([[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z(z[0])
Z([3,'movieTipsCard'])
Z([[2,'&&'],[[7],[3,'movie']],[[2,'>'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'isTips',[1,true]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx48_3);return __WXML_GLOBAL__.ops_cached.$gwx48_3
}
__WXML_GLOBAL__.ops_set.$gwx48=z;
__WXML_GLOBAL__.ops_init.$gwx48=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/movie-group/template/_button-dialog.wxml','./pages/movie-group/template/_group-subscribe.wxml','./pages/movie-group/template/_movie-card.wxml'];d_[x[0]]={}
d_[x[0]]["buttonDialog"]=function(e,s,r,gg){
var z=gz$gwx48_1()
var b=x[0]+':buttonDialog'
r.wxVkey=b
gg.f=$gdc(f_["./pages/movie-group/template/_button-dialog.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["groupSubscribe"]=function(e,s,r,gg){
var z=gz$gwx48_2()
var b=x[1]+':groupSubscribe'
r.wxVkey=b
gg.f=$gdc(f_["./pages/movie-group/template/_group-subscribe.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx48_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["movieBaseCard"]=function(e,s,r,gg){
var z=gz$gwx48_3()
var b=x[2]+':movieBaseCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/movie-group/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx48_3()
var b=x[2]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/movie-group/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,8,e,s,gg)
var oD=_gd(x[2],xC,e_,d_)
if(oD){
var fE=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[2],1,1446)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["movieTipsCard"]=function(e,s,r,gg){
var z=gz$gwx48_3()
var b=x[2]+':movieTipsCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/movie-group/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,10,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,12,e,s,gg)
var fE=_gd(x[2],oD,e_,d_)
if(fE){
var cF=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[2],1,1974)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx48_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/template/_button-dialog.wxml'] = [$gwx48, './pages/movie-group/template/_button-dialog.wxml'];else __wxAppCode__['pages/movie-group/template/_button-dialog.wxml'] = $gwx48( './pages/movie-group/template/_button-dialog.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/template/_group-subscribe.wxml'] = [$gwx48, './pages/movie-group/template/_group-subscribe.wxml'];else __wxAppCode__['pages/movie-group/template/_group-subscribe.wxml'] = $gwx48( './pages/movie-group/template/_group-subscribe.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/template/_movie-card.wxml'] = [$gwx48, './pages/movie-group/template/_movie-card.wxml'];else __wxAppCode__['pages/movie-group/template/_movie-card.wxml'] = $gwx48( './pages/movie-group/template/_movie-card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/movie-group/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={TPLS:["yjHCfwmqC-RFHylS8yoLVk--mrKmA-ze02bHQOQD1F8","8B33u4mj899u7Sqwnc5ovuRybsqwU7J7dI69OjpOr5g","BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"],GA_BTN:["邀请好友","查看奖品","已失效"],SUB_ICON:[{icon:"//obj.pipi.cn/festatic/common/image/f3c5b54ad4ad1435184aebd1481399f0.png",txt:"活动进度通知"},{icon:"//obj.pipi.cn/festatic/common/image/debab809c036ad46dcc626b8fef30055.png",txt:"优惠券到账提醒"},{icon:"//obj.pipi.cn/festatic/common/image/9f12f4a8b1b6062c31ca9bfc6e315b67.png",txt:"优惠券过期提醒"}],MODAL_TIPS:[{icon:"//obj.pipi.cn/festatic/common/image/335311c2f739b63296907b4d0fd7bec4.png",txt:"电影开售第一时间通知你哦 ~ "},{icon:"//obj.pipi.cn/festatic/common/image/b2cc0c85e43041d0caa074096daff33d.png",txt:"还有优惠券到期提醒呢 ~"}],GA_ROLE:{1:"团长",2:"团员"},GA_PRIZE_STATUS:[{word:"进行中",class:"red"},{word:"已成功",class:"gold"},{word:"已失效",class:"grey"}],BARGAIN_COOKIE:{RISK:"bargain_risk",NAME:"CSRF_AD"},START_GOODS_ERR:{51102:6,51103:6,51104:6,51203:5}}}();
},{isPage:false,isComponent:false,currentFile:'pages/movie-group/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/movie-group/_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var r=Object.assign||function(r){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n])}return r},t=require("../../scripts/utils");module.exports=r({},t,{ellipsisName:function(r){return r.length>8&&(r=r.slice(0,8)+"..."),r},convert:function(r){return(r=(1*(r||0)/100).toFixed(2))==Math.floor(r)?Math.floor(r):r},splitThemeTxt:function(r,t){r&&r[t]&&(r[t+"_arr"]=r[t].split("%s"))},isExpired:function(r){return+Date.now()-1e3*r>0},getRandomItem:function(r){return Array.isArray(r)?r[Math.floor(Math.random()*r.length)]:r},getPageParams:function(){return getCurrentPages().slice(-1)[0].options},isSameObject:function(r,t){return!(!r||!t||r.length!==t.length)&&Object.keys(r).every((function(e){return r[e]===t[e]}))},isSameObjectArray:function(r,t){if(!Array.isArray(r)||!Array.isArray(t))return!1;var e=r.length;if(e!=t.length)return!1;for(;e--;)if(!this.isSameObject(r[e],t[e]))return!1;return!0},toFixed:function(r,t){var e=(Math.round(r*Math.pow(10,t))/Math.pow(10,t)).toString();e.indexOf(".")<0&&(e+=".");for(var n=e.length-e.indexOf(".");n<=t;n++)e+="0";return e}})}();
},{isPage:false,isComponent:false,currentFile:'pages/movie-group/_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/movie-group/scripts/group-request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},e=getApp(),r={getHeader:function(){return{"X-Channel-ID":e.channelId,token:e.$user&&e.$user.token}},requestSuccess:function(t){return t&&t.body&&0===t.body.sub},getActivityList:function(t){var r=this;return e.request().config("loading",!1).get("/group/activity/info").host("bargain").header(this.getHeader()).query({group_activity_id:t}).end().then((function(t){return r.requestSuccess(t)?t.body.data:t.body})).catch((function(t){r.reportError(t)}))},startGroup:function(r,n){var i=this,o=n.deviceInfoByQQ,u=n.sign,a=n.time_stamp,c=n.clientType,s=n.cityId,d=n.wechatFingerprint,h=n.version,y=n.utmMedium,g=n.uuid,p=n.openId;return e.request().post("/activity/launch").host("bargain").header(t({},this.getHeader(),{openId:p,uuid:g})).query(t({},r,{deviceInfoByQQ:o,sign:u,time_stamp:a,clientType:c,cityId:s,wechatFingerprint:d,version:h,utmMedium:y})).end().then((function(t){return i.requestSuccess(t)?t.body.data:t.body})).catch((function(t){i.reportError(t)}))},getGroupPart:function(t){var r=this;return e.request().get("/activity/ispartook").host("bargain").header(this.getHeader()).query(t).end().then((function(t){return r.requestSuccess(t)?t.body.data:t.body})).catch((function(t){r.reportError(t)}))},joinGroup:function(r,n){var i=this,o=n.deviceInfoByQQ,u=n.sign,a=n.time_stamp,c=n.clientType,s=n.cityId,d=n.wechatFingerprint,h=n.version,y=n.utmMedium,g=n.openId,p=n.uuid;return e.request().post("/activity/bargain").host("bargain").header(t({},this.getHeader(),{openId:g,uuid:p})).query(t({},r,{deviceInfoByQQ:o,sign:u,time_stamp:a,clientType:c,cityId:s,wechatFingerprint:d,version:h,utmMedium:y})).end().then((function(t){return i.requestSuccess(t)?t.body.data:t.body})).catch((function(t){i.reportError(t)}))},getDetail:function(t){var r=this;return e.request().get("/activity/info").host("bargain").header(this.getHeader()).query(t).end().then((function(t){return r.requestSuccess(t)?t.body.data:t.body})).catch((function(t){r.reportError(t)}))},getPersonInfo:function(t){var r=this;return e.request().get("/activity/actors").host("bargain").header(this.getHeader()).query(t).end().then((function(t){return r.requestSuccess(t)?t.body.data:t.body})).catch((function(t){return t}))},getMineActivity:function(t){var r=this;return e.request().get("/group/activity/my/list").host("bargain").header(this.getHeader()).query(t).end().then((function(t){return r.requestSuccess(t)?t.body.data:t.body})).catch((function(t){r.reportError(t)}))},getPrizeInfo:function(t){var r=this;return e.request().get("/group/activity/my/award").host("bargain").header(this.getHeader()).query(t).end().then((function(t){return r.requestSuccess(t)?t.body.data:t.body})).catch((function(t){r.reportError(t)}))},getShareRules:function(r){var n=this;return e.request().get("/api/getsharerule.json").host("ecologypublic").query(t({},r,{platformId:14,overallType:1,channelId:70001})).header({"content-type":"application/json;charset=utf-8"}).end().then((function(t){if(t&&t.body&&t.body.success)return t.body.data})).catch((function(t){n.reportError(t)}))}};module.exports=r}();
},{isPage:false,isComponent:false,currentFile:'pages/movie-group/scripts/group-request.js'});$gwx48_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_0 || [];
function gz$gwx48_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'goods']])
Z([3,'activity-detail'])
Z([a,[3,'background: '],[[6],[[7],[3,'group_activity']],[3,'color']]])
Z([3,'groups-container'])
Z([[7],[3,'peoples']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'is_initiator']],[1,1]])
Z([[7],[3,'timeWord']])
Z([3,'coupon-result'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUnWish']]],[[2,'!'],[[7],[3,'nowIsSub']]]],[[2,'!'],[[7],[3,'movie']]]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'SUB_ICON',[[7],[3,'SUB_ICON']]],[[8],'subSuccess',[[7],[3,'subSuccess']]]],[[8],'group_activity_id',[[6],[[7],[3,'activity']],[3,'group_activity_id']]]],[[8],'goods_id',[[7],[3,'goods_id']]]],[[8],'activity_id',[[7],[3,'activity_id']]]],[[8],'hasSub',[[7],[3,'hasSub']]]],[[8],'movieId',[[7],[3,'movieId']]]])
Z([3,'groupSubscribe'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isUnWish']],[[2,'!'],[[7],[3,'nowIsSub']]]],[[7],[3,'nowNoWish']]],[[2,'!'],[[7],[3,'btn_status']]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'nowNoWish']]]],[[8],'subSuccess',[[7],[3,'subSuccess']]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z([3,'movieTipsCard'])
Z([[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'nowNoWish']]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z([3,'movieCard'])
Z([[7],[3,'showDialog']])
Z([[8],'dialogInfo',[[7],[3,'dialogInfo']]])
Z([3,'buttonDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_0=true;
var x=['./pages/movie-group/detail/index.wxml','../template/_movie-card.wxml','../../../tpl/count-down.wxml','../template/_group-subscribe.wxml','../template/_button-dialog.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_0_1()
var fE=e_[x[0]].i
var cF=e_[x[0]].j
_ai(fE,x[1],e_,x[0],1,1)
_ai(fE,x[2],e_,x[0],1,45)
_ai(fE,x[3],e_,x[0],1,89)
_ai(fE,x[4],e_,x[0],1,138)
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',3,e,s,gg)
var aL=_v()
_(oJ,aL)
var tM=function(bO,eN,oP,gg){
var oR=_v()
_(oP,oR)
if(_oz(z,6,bO,eN,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
return oP
}
aL.wxXCkey=2
_2z(z,4,tM,e,s,gg,aL,'item','index','index')
var lK=_v()
_(oJ,lK)
if(_oz(z,7,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oH,oJ)
var fS=_n('view')
_rz(z,fS,'class',8,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,9,e,s,gg)){cT.wxVkey=1
var hU=_v()
_(cT,hU)
var oV=_oz(z,11,e,s,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,5382)
}
else if(_oz(z,12,e,s,gg)){cT.wxVkey=2
var lY=_v()
_(cT,lY)
var aZ=_oz(z,14,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,5593)
}
else{cT.wxVkey=3
var b3=_v()
_(cT,b3)
var o4=_oz(z,16,e,s,gg)
var x5=_gd(x[0],o4,e_,d_)
if(x5){
var o6=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[0],1,5763)
}
cT.wxXCkey=1
_(oH,fS)
var cI=_v()
_(oH,cI)
if(_oz(z,17,e,s,gg)){cI.wxVkey=1
var f7=_v()
_(cI,f7)
var c8=_oz(z,19,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],1,5866)
}
cI.wxXCkey=1
_(hG,oH)
}
_ic(x[5],e_,x[0],e,s,r,gg);
hG.wxXCkey=1
fE.pop()
fE.pop()
fE.pop()
fE.pop()
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/detail/index.wxml'] = [$gwx48_XC_0, './pages/movie-group/detail/index.wxml'];else __wxAppCode__['pages/movie-group/detail/index.wxml'] = $gwx48_XC_0( './pages/movie-group/detail/index.wxml' );
	;__wxRoute = "pages/movie-group/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie-group/detail/index.js";define("pages/movie-group/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function i(t){return function(){var i=t.apply(this,arguments);return new Promise((function(t,e){return function o(a,r){try{var n=i[a](r),s=n.value}catch(t){return void e(t)}if(!n.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}var e=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var e=[],o=!0,a=!1,r=void 0;try{for(var n,s=t[Symbol.iterator]();!(o=(n=s.next()).done)&&(e.push(n.value),!i||e.length!==i);o=!0);}catch(t){a=!0,r=t}finally{try{!o&&s.return&&s.return()}finally{if(a)throw r}}return e}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},a=require("../../../scripts/movie"),r=t(require("../scripts/group-request")),n=require("../_constant"),s=t(require("../../../scripts/md5")),c=t(require("../_utils")),u=getApp(),d={val_cid:"c_movie_hhbhozaf",data:{SUB_ICON:n.SUB_ICON,userId:u.$user&&u.$user.userId,showDialog:!1,is_partook:1},onLoad:function(t){var i=this;this.options=t,this.time_stamp=Date.parse(new Date)/1e3,u.checkLogin({success:function(){i.setData(o({},t,{userId:u.$user.userId,otherId:t.otherId||u.$user.userId,nowIsSub:u.get("movie-group-"+t.goods_id),subSuccess:u.get("movie-group-"+t.goods_id),shareInfo:{description:["来拼团吧"],path:"/pages/movie-group/detail/index?goods_id="+t.goods_id+"&activity_id="+t.activity_id+"&movieId="+t.movieId+"&group_activity_id="+t.group_activity_id}})),i.initData()}})},backToNullList:function(){var t=this.data.group_activity_id;u.goto("/pages/movie-group/list/index?nullDate=true&group_activity_id="+t,!0)},onUnload:function(){clearInterval(this.timer)},joinGroup:function(){var t=this;return i(regeneratorRuntime.mark((function i(){var o,a,n,d,h;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(o=Date.parse(new Date)/1e3,a=t.data,n=a.activity_id,d=a.group_activity_id,h=a.isJoin,!(void 0!==h&&h)){i.next=4;break}return i.abrupt("return");case 4:return t.setData({isJoin:!0}),i.next=7,t.subscribeMessage();case 7:t.loading(!0),u.riskWrapper((function(i){var a=e(i,3),h=a[0],l=a[1],v=a[2];l.uuid=u.$uuidV2;var p=u.$user.token,f=u.$user.openId,g=u.$uuidV2,_=u.clientType||"",m=u.getPropSafely("$location.city.id",u,0),y=u.version,b=u.isIphone?"iphone":"android",D=c.default.stringConcat(JSON.stringify(l),f,p,o,n);D=(0,s.default)(D);var I={token:p,openId:f,code:h.code,uuid:g,deviceInfoByQQ:l,sign:D,time_stamp:o,clientType:_,cityId:m,wechatFingerprint:v,version:y,utmMedium:b};r.default.joinGroup({activity_id:n},I).then((function(i){t.loading(!1),i.sub?101===i.sub?(t.toast(i.msg),t.setData({noDescribe:!0})):40004===i.sub?(t.toast("操作频繁，请稍后再试"),t.setData({noDescribe:!0})):t.setData({dialogInfo:{word:i.msg.slice(4),buttonWord:"我也要发起拼团～",buttonHref:"/pages/movie-group/list/index?group_activity_id="+d},noDescribe:!0,showDialog:!0}):(t.toast("恭喜你，成功入团"),t.setData({is_partook:1})),t.setData({isJoin:!1}),t.getDetailInfo(!0)})).catch((function(i){t.setData({isJoin:!1}),t.reportError(i)}))}));case 9:case"end":return i.stop()}}),i,t)})))()},checkGroup:function(){var t=this,i=this.data.activity_id;r.default.getGroupPart({activity_id:i}).then((function(i){t.setData({is_partook:i.is_partook})})).catch((function(i){t.reportError(i)}))},closeDialog:function(){this.setData({showDialog:!1})},initData:function(){this.data.activity_id>=0?(this.getDetailInfo(),this.checkGroup()):this.backToNullList()},getDetailInfo:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=this.data,o=e.activity_id,a=e.goods_id;r.default.getDetail({goods_id:a,activity_id:o}).then((function(e){var a=e.goods,n=e.activity,s=e.group_activity,c=[];r.default.getPersonInfo({activity_id:o}).then((function(e){c=c.concat(e),t.setData({initiator:c,goods:a,activity:n,group_activity:s},(function(){t.dealWithPeoples(c,n.total_knives),t.dealTime(n,i),t.loadMovie()}))})).catch((function(i){t.reportError(i)})),t.setData({shareInfo:{description:[s.share_title],pic:s.share_image}})})).catch((function(i){t.loading(!1),t.reportError(i),t.backToNullList()}))},onShareAppMessage:function(){var t=this.data,i=t.shareInfo,e=t.goods_id,o=t.activity_id,a=t.movieId,r=t.group_activity_id,n=i.description,s=void 0===n?"":n,c=i.pic;return{title:s[0],path:"/pages/movie-group/detail/index?goods_id="+e+"&activity_id="+o+"&movieId="+a+"&group_activity_id="+r,imageUrl:c}},dealTime:function(t,i){var e=this,o=t.end_time;if(0!==t.bg_status)return this.timer&&clearInterval(this.timer),void this.setData({timeWord:!1});var a=o-(new Date).getTime()/1e3;this.timer&&clearInterval(this.timer),a>0&&(i||this.loading(!0),this.timer=setInterval((function(){e.setData({timeWord:e.calculTime(a)},(function(){e.loading(!1),(a-=1)<0&&(clearInterval(e.timer),e.initData())}))}),1e3))},calculTime:function(t){var i=(this.data.activity,Math.floor(t%60)),e=Math.floor(t/60%60),o=Math.floor(t/60/60);return i<10&&(i="0"+i),e<10&&(e="0"+e),o<10&&(o="0"+o),"请在 "+o+" : "+e+" : "+i+" 时间内成团"},loadMovie:function(){var t=this,i=this.data,e=i.movieId,o=i.group_activity;e?(0,a.movie)(e).then((function(i){var a=i.wishst,r=i.showst,n=!a,s=!a,c="";o&&o.pre_sell_status&&(c=[3,4].includes(r)?r:""),t.setData({movieId:e,movie:i,isUnWish:n,btn_status:c,nowNoWish:s})})):this.setData({btn_status:0})},dealWithPeoples:function(){for(var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=arguments[1],e=i-t.length;t.length<i;)t.push({user_pic:"https://p1.meituan.net/scarlett/656a87d0be494e39d7b934eb9d3aacc06259.png",emptyUser:!0});this.setData({peoples:t,remainPeople:e,maxPeople:i})},statsInfo:function(){},cancelWishTap:function(){this.setData({isAutoWish:!1}),this.cancelToast()},wishTap:function(){this.wish()},wish:function(){var t=this,i=this.data,e=i.goods_id,o=i.activity_id,r=i.movieId,n=i.group_activity_id;this.stats("b_movie_l47qaq73_mc",{group_activity_id:n,goods_id:e,activity_id:o,movie_id:r}),r&&u.checkLogin({success:function(){t.subscribeMessage(),(0,a.movieWish)({method:"post",movieId:r,bid:"b_movie_couponwant_mc"}).then((function(i){i.data.id>0&&t.setData({nowNoWish:!1}),t.toast("已想看")})).catch((function(i){t.reportError(i)}))}})},wishAndSubscribe:function(){this.wish()},cancelToast:function(){wx.hideToast(),this.toast("您已标记过想看")},onPullDownRefresh:function(){this.initData()},subscribeMessage:function(){var t=this;return i(regeneratorRuntime.mark((function i(){var e,o,a;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(e=t.data,o=e.goods_id,!e.noDescribe){i.next=3;break}return i.abrupt("return");case 3:return i.next=5,t.requestSubscribeMessage({tplKey:"purchase_detail_guest",biz:t.SM_BIZ_ENUM.BARGAIN,scene:[o,"",""]}).catch((function(i){t.reportError(i)}));case 5:(a=i.sent)&&a.success&&a.allAccept&&(u.set("movie-group-"+o,!0,{expires:86400}),t.setData({subSuccess:!0}));case 7:case"end":return i.stop()}}),i,t)})))()}};u.MoviePage(d)}();
},{isPage:true,isComponent:true,currentFile:'pages/movie-group/detail/index.js'});require("pages/movie-group/detail/index.js");$gwx48_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_1 || [];
function gz$gwx48_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'nullDate']]])
Z([3,'activity'])
Z([a,[3,'background-color: '],[[6],[[7],[3,'activityList']],[3,'color']]])
Z([[2,'&&'],[[6],[[7],[3,'activityList']],[3,'movie_id']],[[7],[3,'movie']]])
Z([[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z([3,'b_movie_crd7c9wg_mc'])
Z([[9],[[9],[[8],'group_activity_id',[[7],[3,'group_activity_id']]],[[8],'goods_id',[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'goods_id']]]],[[8],'activity_id',[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'activity_id']]]])
Z([3,'b_movie_crd7c9wg_mv'])
Z([3,'movieCard'])
Z([[7],[3,'showDialog']])
Z([[8],'dialogInfo',[[7],[3,'dialogInfo']]])
Z([3,'buttonDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_1=true;
var x=['./pages/movie-group/list/index.wxml','../template/_movie-card.wxml','../template/_button-dialog.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_1_1()
var oBB=e_[x[0]].i
var lCB=e_[x[0]].j
_ai(oBB,x[1],e_,x[0],1,1)
_ai(oBB,x[2],e_,x[0],1,45)
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,3,e,s,gg)){eFB.wxVkey=1
var oHB=_v()
_(eFB,oHB)
var xIB=_oz(z,8,e,s,gg)
var oJB=_gd(x[0],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[0],1,3864)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,9,e,s,gg)){bGB.wxVkey=1
var cLB=_v()
_(bGB,cLB)
var hMB=_oz(z,11,e,s,gg)
var oNB=_gd(x[0],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[0],1,4298)
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(aDB,tEB)
}
else{aDB.wxVkey=2
}
_ic(x[3],e_,x[0],e,s,r,gg);
aDB.wxXCkey=1
oBB.pop()
oBB.pop()
lCB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/list/index.wxml'] = [$gwx48_XC_1, './pages/movie-group/list/index.wxml'];else __wxAppCode__['pages/movie-group/list/index.wxml'] = $gwx48_XC_1( './pages/movie-group/list/index.wxml' );
	;__wxRoute = "pages/movie-group/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie-group/list/index.js";define("pages/movie-group/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function i(t){return function(){var i=t.apply(this,arguments);return new Promise((function(t,e){return function a(r,n){try{var s=i[r](n),o=s.value}catch(t){return void e(t)}if(!s.done)return Promise.resolve(o).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(o)}("next")}))}}var e=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var e=[],a=!0,r=!1,n=void 0;try{for(var s,o=t[Symbol.iterator]();!(a=(s=o.next()).done)&&(e.push(s.value),!i||e.length!==i);a=!0);}catch(t){r=!0,n=t}finally{try{!a&&o.return&&o.return()}finally{if(r)throw n}}return e}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a])}return t},r=require("../../../scripts/movie"),n=require("../_constant"),s=t(require("../scripts/group-request")),o=t(require("../../../scripts/md5")),c=t(require("../_utils")),u=getApp();u.MoviePage({val_cid:"c_movie_3kak1gio",data:{myCount:0,group_id:123,current:0,activityList:[],nullDate:!1,showDialog:!1,timer:[],countdown:[]},onLoad:function(t){this.setData(a({},t,{shareInfo:{description:["来拼团吧"],path:"/pages/movie-group/list/index?group_activity_id="+t.group_activity_id}})),!this.data.nullDate&&t.group_activity_id?this.initData():this.setData({nullDate:!0})},onShow:function(){this.initData()},onUnload:function(){this.timer&&clearInterval(this.timer)},initData:function(){this.fetchList()},checkCurrent:function(t,i){var e=i;return t[e]?5===t[e].button_status?this.checkCurrent(t,e+1):e:e-1},fetchList:function(){var t=this,i=this.data.group_activity_id,e=this.data.current;s.default.getActivityList(i).then((function(i){if(2!==i.status){var a=i;t.getBtnStatus(a.goods),e=t.checkCurrent(a.goods,e),t.setData({activityList:a,movieId:a.movie_id,current:e,shareInfo:{description:[a.share_title],pic:a.share_image}},(function(){t.loadMovie()}))}else t.setData({nullDate:!0})})).catch((function(i){t.reportError(i),t.setData({nullDate:!0})}))},getBtnStatus:function(t){var i=this,e=this.data,a=e.countdown,r=e.timer;t.map((function(t,e){if(1===t.button_status){i.loading(!0),a[e]=!0;var n=t.goods_online_start_time-(new Date).getTime()/1e3;r[e]&&clearInterval(r[e]),r[e]=setInterval((function(){a[e]=i.calculTime(n),n-=1,i.setData({countdown:a},(function(){if(i.loading(!1),n<0){var t=i.data.activityList;t.goods[e].button_status=2,i.setData({activityList:t}),clearInterval(r[e])}}))}),1e3)}}))},calculTime:function(t){var i=Math.floor(t%60),e=Math.floor(t/60%60),a=Math.floor(t/60/60),r=Math.floor(a/24),n="活动开启";return r>=1?n=r+"天":(i<10&&(i="0"+i),e<10&&(e="0"+e),a<10&&(a="0"+a),n=a+":"+e+":"+i),n},startGroup:function(){var t=this;return i(regeneratorRuntime.mark((function i(){var a,r,d,h,v,f,l,g,p,_,m,y;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(u.checkLogin({success:function(){t.fetchList()}}),a=t.data,r=a.current,d=a.group_activity_id,h=a.movieId,v=a.isStart,f=void 0!==v&&v,l=t.data.activityList,g=l.goods[r],p=g.button_status,_=g.activity_id,m=void 0===_?"":_,y=g.goods_id,!f){i.next=6;break}return i.abrupt("return");case 6:if(t.setData({isStart:!0}),3!==p){i.next=12;break}u.goto("/pages/movie-group/detail/index?goods_id="+y+"&activity_id="+m+"&movieId="+h+"&group_activity_id="+d),t.setData({isStart:!1}),i.next=16;break;case 12:return t.loading(!0),i.next=15,t.subscribeMessage(y);case 15:u.riskWrapper((function(i){var a=e(i,3),v=a[0],f=a[1],g=a[2];f.uuid=u.$uuidV2;var p=u.$user.token,_=u.$user.openId,m=u.$uuidV2,b=u.clientType||"",D=u.getPropSafely("$location.city.id",u,0),w=u.version,I=u.isIphone?"iphone":"android",L=Date.parse(new Date)/1e3,x=c.default.stringConcat(JSON.stringify(f),_,p,L,y);x=(0,o.default)(x);var S={token:p,openId:_,code:v.code,uuid:m,deviceInfoByQQ:f,sign:x,time_stamp:L,clientType:b,cityId:D,wechatFingerprint:g,version:w,utmMedium:I};s.default.startGroup({goods_id:y,group_activity_id:d},S).then((function(i){t.loading(!1),i.sub?51102===i.sub||51103===i.sub||51104===i.sub||51203===i.sub?(t.toast(i.msg),l.goods[r].button_status=n.START_GOODS_ERR[i.sub],t.setData({activityList:l,current:r})):40004===i.sub?t.toast("操作频繁，请稍后再试"):(t.toast(i.msg),t.setData({noDescribe:!0})):(t.setData({activity_id:i.activity_id}),u.goto("/pages/movie-group/detail/index?goods_id="+y+"&activity_id="+i.activity_id+"&movieId="+h+"&group_activity_id="+d),t.fetchList()),t.setData({isStart:!1})})).catch((function(i){t.toast(i.msg),t.reportError(i),t.fetchList()}))}));case 16:case"end":return i.stop()}}),i,t)})))()},closeDialog:function(){this.setData({showDialog:!1})},onShareAppMessage:function(){var t=this.data,i=t.shareInfo,e=t.group_activity_id,a=i.description,r=i.pic;return{title:a[0],path:"/pages/movie-group/list/index?group_activity_id="+e,imageUrl:r}},changeTab:function(t){var i=t.detail.current;this.setData({current:i})},changeCurrent:function(t){var i=this.data,e=i.current,a=i.activityList,r=t.target.dataset.changetype;0===Number(r)?e>0&&this.setData({current:e-1}):1===Number(r)&&e<a.goods.length-1&&this.setData({current:e+1})},loadMovie:function(){var t=this,i=this.data.movieId;i?(0,r.movie)(i).then((function(e){var a=e.wishst,r=e.showst,n=t.data.activityList,s=!a,o="";n&&n.pre_sell_status&&(o=[3,4].includes(r)?r:""),t.setData({movieId:i,movie:e,isUnWish:s,btn_status:o})})):this.setData({btn_status:0})},cancelWishTap:function(){this.cancelToast()},wishTap:function(){this.wish()},wish:function(){var t=this,i=this.data,e=i.movieId,a=i.group_activity_id,n=i.activityList,s=i.current,o=n.goods[s].goods_id;this.stats("b_movie_crd7c9wg_mc",{group_activity_id:a,movie_id:e}),e&&u.checkLogin({success:function(){t.subscribeMessage(o),(0,r.movieWish)({method:"post",movieId:e,bid:"b_movie_couponwant_mc"}).then((function(i){i.data.id>0&&t.setData({isUnWish:!1})})).catch((function(i){return t.reportError(i)}))}})},wishAndSubscribe:function(){this.wish()},cancelToast:function(){wx.hideToast(),this.toast("您已标记过想看")},subscribeMessage:function(t){var e=this;return i(regeneratorRuntime.mark((function i(){var a;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!e.data.noDescribe){i.next=3;break}return i.abrupt("return");case 3:return i.next=5,e.requestSubscribeMessage({tplKey:"purchase_detail_guest",biz:e.SM_BIZ_ENUM.BARGAIN,scene:[t,"",""]}).catch((function(t){e.reportError(t)}));case 5:(a=i.sent)&&a.success&&a.allAccept&&u.set("movie-group-"+t,!0,{expires:86400});case 7:case"end":return i.stop()}}),i,e)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/movie-group/list/index.js'});require("pages/movie-group/list/index.js");$gwx48_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_2 || [];
function gz$gwx48_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ga-mine'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'nullData']]],[[7],[3,'activityList']]],[[6],[[7],[3,'activityList']],[3,'length']]])
Z([3,'item'])
Z([[7],[3,'activityList']])
Z([3,'index'])
Z([3,'ga-item'])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([3,'itemHanlder'])
Z([[6],[[7],[3,'item']],[3,'activity_id']])
Z([[6],[[7],[3,'item']],[3,'goods_id']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[[6],[[7],[3,'countdown']],[[7],[3,'index']]]])
Z([[6],[[7],[3,'item']],[3,'btnWord']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_2=true;
var x=['./pages/movie-group/mine/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_2_1()
var lQB=e_[x[0]].j
var aRB=_n('view')
_rz(z,aRB,'class',0,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,1,e,s,gg)){tSB.wxVkey=1
var eTB=_v()
_(tSB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_mz(z,'view',['class',5,'data-activity_status',1],[],xWB,oVB,gg)
var o2B=_mz(z,'view',['bindtap',7,'data-activity_id',1,'data-goods_id',2],[],xWB,oVB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,10,xWB,oVB,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
_(cZB,o2B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,11,xWB,oVB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=2
_2z(z,3,bUB,e,s,gg,eTB,'item','index','index')
}
else{tSB.wxVkey=2
}
tSB.wxXCkey=1
_(r,aRB)
_ic(x[1],e_,x[0],e,s,r,gg);
lQB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/mine/index.wxml'] = [$gwx48_XC_2, './pages/movie-group/mine/index.wxml'];else __wxAppCode__['pages/movie-group/mine/index.wxml'] = $gwx48_XC_2( './pages/movie-group/mine/index.wxml' );
	;__wxRoute = "pages/movie-group/mine/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie-group/mine/index.js";define("pages/movie-group/mine/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var e in a)Object.prototype.hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},a=require("../_constant"),e=(t(require("../../../scripts/countdown")),t(require("../scripts/group-request"))),o=getApp();o.MoviePage({val_cid:"c_movie_jqfw5gld",data:{activityList:[],hasMore:!0,myCount:0,timer:[],countdown:[],nullData:!1},onLoad:function(t){var a=this;o.checkLogin({success:function(){a.setData(i({},t,{userId:o.$user.userId})),a.initData()}}),wx.hideShareMenu()},onUnload:function(){this.data.timer.map((function(t){clearInterval(t)}))},initData:function(){this.pageOpt={offset:0,limit:10,page:1},this.bottomRequest=!0,this.total=0,this.getMineList()},getMineList:function(){var t=this,a=this.data.group_activity_id,o=this.data.activityList,n=i({},this.pageOpt,{group_activity_id:a});e.default.getMineActivity(n).then((function(i){var a=i.total,e=i.list;t.total=a,o=o.concat(e),t.getTime(o),t.statusToWord(o),t.pageOpt.offset+=t.pageOpt.limit,t.setData({hasMore:a<o.length},(function(){t.bottomRequest=!0}))})).catch((function(i){t.reportError(i),t.setData({nullData:!0})}))},statusToWord:function(t){var i=this,e=t;e=e.map((function(t,e){t.indentityWord=a.GA_ROLE[t.identity],t.statusInfo=a.GA_PRIZE_STATUS[t.status],t.btnWord=a.GA_BTN[t.status];var o=new Date(1e3*t.join_time),n=o.getFullYear(),s=i.addZero(o.getMonth()+1),r=i.addZero(o.getDate()),d=i.addZero(o.getHours()),u=i.addZero(o.getMinutes()),c=i.addZero(o.getSeconds());return t.join_time_word=n+"-"+s+"-"+r+" "+d+":"+u+":"+c+"参团",t})),this.setData({activityList:e})},getTime:function(t){var i=this,a=this.data,e=a.countdown,o=a.timer;t.map((function(t,a){if(0===t.status){i.loading(!0),e[a]=!0;var n=t.end_time-(new Date).getTime()/1e3;o[a]&&clearInterval(o[a]),o[a]=setInterval((function(){e[a]=i.calculTime(n),n-=1,i.setData({countdown:e},(function(){i.loading(!1),n<0&&(e[a]=!1,i.setData({countdown:e}),clearInterval(o[a]))}))}),1e3)}}))},calculTime:function(t){return{seconds:this.addZero(Math.floor(t%60)),min:this.addZero(Math.floor(t/60%60)),hours:this.addZero(Math.floor(t/60/60))}},addZero:function(t){return t<10?"0"+t:t},myBtnHandler:function(t){var i=t.currentTarget.dataset,a=i.goods_id,e=i.activity_id,n=i.btn_status,s=this.data,r=s.movieId,d=s.group_activity_id;2!==n&&(0===n?(this.stats("b_movie_fr2k9imt_mc",{group_activity_id:d,goods_id:a,custom:{activity_id:e}}),o.goto("/pages/movie-group/detail/index?goods_id="+a+"&activity_id="+e+"&movieId="+r+"&group_activity_id="+d)):1===n&&(this.stats("b_movie_g01xls3p_mc",{group_activity_id:d,goods_id:a,custom:{activity_id:e}}),o.goto("/pages/movie-group/prize/index?goods_id="+a+"&activity_id="+e+"&group_activity_id="+d)))},onReachBottom:function(t){if(this.bottomRequest){this.bottomRequest=!1;var i=this.data.activityList;this.total>i.length&&this.getMineList()}},itemHanlder:function(t){var i=t.currentTarget.dataset,a=i.goods_id,e=i.activity_id,n=this.data,s=n.movieId,r=n.group_activity_id;o.goto("/pages/movie-group/detail/index?goods_id="+a+"&activity_id="+e+"&movieId="+s+"&group_activity_id="+r)},onPullDownRefresh:function(){var t=this;this.setData({hasMore:!0,activityList:[]},(function(){t.initData()}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/movie-group/mine/index.js'});require("pages/movie-group/mine/index.js");$gwx48_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_3 || [];
function gz$gwx48_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'winners']],[3,'length']],[1,0]])
Z([a,[3,'other-prize '],[[2,'&&'],[[2,'!'],[[7],[3,'otherWinners']]],[1,'add-padding']]])
Z([[2,'!=='],[[7],[3,'identity']],[1,1]])
Z([[7],[3,'otherWinners']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_3=true;
var x=['./pages/movie-group/prize/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_3_1()
var l5B=e_[x[0]].j
var a6B=_v()
_(r,a6B)
if(_oz(z,0,e,s,gg)){a6B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',1,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,2,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,3,e,s,gg)){b9B.wxVkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
_(a6B,t7B)
}
_ic(x[1],e_,x[0],e,s,r,gg);
a6B.wxXCkey=1
l5B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/prize/index.wxml'] = [$gwx48_XC_3, './pages/movie-group/prize/index.wxml'];else __wxAppCode__['pages/movie-group/prize/index.wxml'] = $gwx48_XC_3( './pages/movie-group/prize/index.wxml' );
	;__wxRoute = "pages/movie-group/prize/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie-group/prize/index.js";define("pages/movie-group/prize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var e in a)Object.prototype.hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},a=require("../scripts/group-request"),e=(t=a)&&t.__esModule?t:{default:t},r=getApp(),n={val_cid:"c_movie_df9g05oq",onLoad:function(t){this.setData(i({},t,{shareInfo:{description:["来拼团吧"],path:"/pages/movie-group/list/index?group_activity_id="+t.group_activity_id},otherWinners:!1,cardOpen:!0})),this.initData()},initData:function(){var t=this,a=this.data,r=a.goods_id,n=a.activity_id,o=this.data,s=o.otherWinners,c=o.cardOpen;e.default.getPrizeInfo({goods_id:r,activity_id:n}).then((function(a){var e=a.share_image,r=(a.share_subtitle,a.share_title),n=a.winners;n&&n.length>2&&(s=!0,c=!1),t.setData(i({},a,{winners:n,otherWinners:s,cardOpen:c,shareInfo:{description:[r],pic:e}}))})).catch((function(i){t.reportError(i),t.backToNullList()}))},changeCardType:function(){var t=this.data.cardOpen;this.setData({cardOpen:!t})},backToNullList:function(){var t=this.data.group_activity_id;r.goto("/pages/movie-group/list/index?nullDate=true&group_activity_id="+t,!0)},statsInfo:function(){},onShareAppMessage:function(){var t=this.data,i=t.shareInfo,a=t.group_activity_id,e=i.description,r=i.pic;return{title:e[0],path:"/pages/movie-group/list/index?group_activity_id="+a,imageUrl:r}}};r.MoviePage(n)}();
},{isPage:true,isComponent:true,currentFile:'pages/movie-group/prize/index.js'});require("pages/movie-group/prize/index.js");