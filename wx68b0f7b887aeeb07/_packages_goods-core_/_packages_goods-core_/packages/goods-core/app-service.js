var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/progress/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/@y-open/vt/dist/count-down/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"./components/ump-customer-card/index","c":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.json'] = {"component":true,"usingComponents":{"a":"./ump-benefit","b":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.json'] = {"component":true,"usingComponents":{"a":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/points-price/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.json'] = {"component":true,"usingComponents":{"a":"./components/SkuNavItem","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/progress/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.json'] = {"component":true,"usingComponents":{"a":"./NomalCountDown","b":"./StockCountDown","_":"../../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/common-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.json'] = {"component":true,"usingComponents":{"a":"./../base","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.json'] = {"component":true,"usingComponents":{"a":"./../base","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.json'] = {"component":true,"usingComponents":{"a":"./components/text","b":"./components/view","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/index.json'] = {"component":true,"usingComponents":{"a":"./danmaku-item/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/notice-bar/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/item-card/index","b":"/@y/dt/src/captain/layout/layout","c":"/@y/dt/src/captain/layout/layout-item","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"./components/RowRecommendGoods","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/@y-open/vt/dist/count-down/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/count-down/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.json'] = {"component":true,"usingComponents":{"a":"./components/Countdown","b":"./components/Groupon","c":"./components/InSourcingFissionCoupon","d":"./components/ShareEncourage","e":"./components/LimitedSeckillPop","f":"./components/NewCustomerCouponPop","g":"./components/GroupBargin","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/faq/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/price-intro/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/group-block/date-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.json'] = {"component":true,"usingComponents":{"a":"./../date-item/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/group-block/service-category-block/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/image-block/screen-full/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-controls/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/packages/async-tee/@y-open/vt/dist/slider/index","c":"./../video-toggle/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-toggle/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/cell-group/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.json'] = {"component":true,"usingComponents":{"a":"./PromotionCard","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"/vant/es/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.json'] = {"component":true,"usingComponents":{"a":"/@y/ppt/lib/user-authorize/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/@y-open/vt/dist/popup/index.weapp","c":"./components/PromotionCard","d":"./components/CashBackRule","e":"./components/EstimatePricePop","f":"./components/MeetReducePostage","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/Container.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/dist/datetime-picker/index","c":"./components/SkuImage","d":"./components/SkuPrice","e":"./components/SkuStock","f":"./components/SkuRowWrap","g":"./components/SkuMessage","h":"./components/SkuBirthday","i":"./components/SkuAction","j":"./components/SkuStepper","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuAction.json'] = {"component":true,"usingComponents":{"a":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuBirthday.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","b":"./BirthdayRowItem","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuImage.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuMessage.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","d":"./DateTimeField","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuPrice.json'] = {"component":true,"usingComponents":{"a":"./SkuTag","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRow.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.json'] = {"component":true,"usingComponents":{"a":"./SkuRow","b":"./SkuRowItem","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStepper.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/stepper/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStock.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuTag.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.json'] = {"component":true,"usingComponents":{"a":"./price-calendar/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../date-calendar/index","_":"../../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.json'] = {"component":true,"usingComponents":{"a":"./Item","b":"./../../components/SkuRow","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/cell-group/index","c":"./ReviewTags","d":"./ReviewItemContent","e":"./ReviewItemHeader","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.json'] = {"component":true,"usingComponents":{"a":"./ReviewImgList","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","b":"./Rate","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.json'] = {"component":true,"usingComponents":{"a":"./../components/ReviewCell","b":"./../components/ReviewDetail","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.json'] = {"component":true,"usingComponents":{"a":"./ActionItem","b":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","c":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","d":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./SharePop","b":"./../components/poster-pop/index","c":"./../components/guide/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"./../shop-base-info/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../widgets/shop-tags/rt/index","b":"./../components/shop-base-info/index","c":"./../components/multi-store-info/index","d":"./../components/operate-btn/index","e":"./../components/benefit-content/index","f":"./../components/old-shop-pop/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/list/index","b":"./TradeRecordsItem","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"./PopList","c":"./PopHeader","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"./../components/TradeRecordsItem","c":"./../components/TradeRecordsPop","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63 || [];
__WXML_GLOBAL__.ops_set.$gwx63=z;
__WXML_GLOBAL__.ops_init.$gwx63=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx63();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packages/goods-core/c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.ids=[11],exports.modules={"/ko+":function(t,e,i){i.d(e,"b",function(){return c}),i.d(e,"a",function(){return u});var a=i("Fcif"),r=i("gLTC");function n(t,e,i){var{v:a,kS:r}=t[i];return(a||[]).find(t=>t.id===e[r])}var s=!1;var o=!1;function c(t){var{activityType:e,multiSkuDecision:i,tree:a,list:c,isShowOldPrice:u,selected:l,selectValue:d,lastData:h,isInit:f,skuScene:p}=t,m=function(t,e,i){var a;if((null==t?void 0:t.length)<=1)return(null==(a=t[0])?void 0:a.kS)||"";var r=(t||[]).map(t=>t.kS).filter(t=>!e[t]),n=r.length;return n>1?"":1===n?r.pop():null==i?void 0:i.skuKeyStr}(a,l,d);if(null!=h&&h.finalRow&&m===(null==h?void 0:h.finalRow)&&null!=l&&l[m])return{noUpdate:!0};var{showPriceLabel:v,priceMap:g={}}=function(t){var{multiSkuDecision:e,isShowOldPrice:i,list:a,tree:n,finalRow:s,activityType:o,selected:c,isInit:u,skuScene:l}=t;if(!e.skuDifferentialPrice||!s)return{showPriceLabel:!1};var d={},h=Object.keys(c).filter(t=>t!==s);a.forEach(t=>{h.every(e=>!c[e]||+c[e]==+t[e])&&(d[t[s]]=i?t.oldPrice:t.price)});var f=Object.keys(d),p=n.filter(t=>t.kS===s);return f.length<(null==p?void 0:p.length)&&p.filter(t=>f.indexOf(""+t.id)<0).forEach(t=>{var e=a.find(e=>+e[s]==+t.id);d[t.id]=i?e.oldPrice:e.price}),new Set(Object.values(d)).size>1?(Object(r.e)({is_default:u,show_floor:s,sku_type:l}),{showPriceLabel:!0,priceMap:d}):{showPriceLabel:!1}}({multiSkuDecision:i,tree:a,list:c,isShowOldPrice:u,finalRow:m,activityType:e,selected:l,isInit:f,skuScene:p});return{finalRow:m,showPriceLabel:v,showStockLabel:function(t){var{tree:e,multiSkuDecision:i,selected:a,skuScene:c}=t,u=!1,{stockHotSku:l}=i;if(l&&!s){var d=e.length-1;u=e.slice(0,d).every(t=>a[t.kS]===l[t.kS]),n(e,l,d)&&(u&&!o&&Object(r.f)({is_default:1},c),o=u)}return u}({tree:a,multiSkuDecision:i,selected:l,skuScene:p}),priceMap:g}}function u(t){var{activityType:e,multiSkuDecision:i,tree:o,list:u,isShowOldPrice:l,selected:d,selectValue:h,lastData:f,skuScene:p}=t,m=c({activityType:e,multiSkuDecision:i,tree:o,list:u,isShowOldPrice:l,selected:d,selectValue:h,lastData:f,isInit:!0,skuScene:p}),v=function(t,e,i){void 0===t&&(t=[]);var{hotSku:a,stockHotSku:o}=e,c="",u=!1;return a&&(c=t[0].kS),o&&(u=1===t.length||t.every(t=>{var e;return(null==(e=t.v)?void 0:e.length)<=1}),n(t,o,t.length-1)&&u&&(Object(r.f)({is_default:0},i),s=u)),{hotRow:c,showStockLabel:u}}(o,i,p);return Object(a.a)({},m,v)}},"3Hzb":function(t,e,i){i.d(e,"a",function(){return r});var a=i("ZLeP");function r(t){if(!Array.isArray(t))return[];for(var e=function(t){return t.extra||(t.extra={}),t.extra.emotion=a.b[~~(Math.random()*a.b.length)],t},i=[],r=0;r<t.length;){var n=i.shift();if(r===n||0===r){var s=t[r];s.type!==a.a.ViewAction&&e(s)}if(i.length>0)r++;else{r+=3;var o=Math.ceil(2*Math.random());i=new Array(o).fill(0).map((t,e)=>r+e)}}return t}},"7NcC":function(t,e,i){i.d(e,"d",function(){return s}),i.d(e,"a",function(){return o}),i.d(e,"b",function(){return c}),i.d(e,"c",function(){return u});var a="https://img01.yzcdn.cn/upload_files/2023/",r=a+"08/31/",n=a+"08/30/",s={VIP1:r+"FrDaRV3niuXKbrJzOxRV77I-UbgK.png",VIP2:r+"FiVmNQ72Mk60lO_RnoylvTy-jIiS.png",VIP3:r+"Fp9AyIJUKtF5tCuWAEMmbLw2n6yh.png",VIP4:r+"FtmUfGNDCL-XhDEAzJGKzDWNfHRb.png",VIP5:r+"FtrF-kH7NxDiS5wBdDPt93fyCmZR.png",VIP6:r+"Fuc9fnllOsQpvb3bRiGJIywLREXc.png",VIP7:r+"FuZntcT_xnxOf0uALUOAo-UuPj2P.png",VIP8:r+"FjzXJF3bysE-hIIzorOmAiFBlQVt.png",VIP9:r+"Fh09EJ2UlEM1zP0WaoeyGd4Hbeu9.png",VIP10:r+"FrM6R58X1SzPPHxUygYpA_Nysh2e.png",SVIP1:n+"FmIYswDWvZ8hG7m0HfI1dVE0UXVL.png",SVIP2:n+"FguzTy6P5tTL0mjcFNshGexcAfxH.png",SVIP3:n+"FiGjYW3Kc5c_KK3944HIWvdPXvE5.png",SVIP4:n+"FuAtkZI7aFkoaZu_cDlcuPYr11UG.png",SVIP5:n+"Fv6lKHzTq_4AFk7D98hMQPrhCxVo.png",SVIP6:n+"Fu8DaRszF73sxaskGBhVTjr-mK_D.png",SVIP7:n+"FnQ3xJhDKFvUIuceY3k4M9LE4y-9.png",SVIP8:n+"FifjanIWjOJ7nam1f-i5DD4RiTRI.png",SVIP9:n+"FrCz5eFKowK_aCb6MXgzHkarwYV9.png",SVIP10:n+"FuO7VKhe0cpfKxQWSl5KPY6BYnWV.png"},o="helpCut",c={Vip:1,Svip:2},u=a+"09/01/Fi31X8yPR8n34KUuvHKFOe7HPqke.png"},"7p7D":function(t,e,i){i.d(e,"a",function(){return r});var a=i("US/N"),r=t=>Object(a.default)({path:"/wscgoods/tee-app/goods-selling-point.json",data:t})},"8idp":function(t,e,i){i.d(e,"a",function(){return n});var a=i("Fcif"),r=i("Nvad"),n=t=>t.map(t=>"string"==typeof t?{text:t,isDefaultStyle:!0}:Object(a.a)({isDefaultStyle:!0},t,{text:Object(r.b)(t.text||t.name||"")}))},Ew4R:function(t,e,i){var a=i("AGZf"),r=i("ONqW"),n=i("9ZMt"),s={et:"view",ei:"view_activite_card",en:"权益卡激活曝光"},o={et:"click",ei:"click_activite_card",en:"权益卡激活点击"};e.a={methods:{benefitcardLogView(){Object(r.a)().log(s)},gotoUrl(t){var{cardAlias:e,kdtId:i}=t;return"/packages/benefit-card/detail/index?alias="+e+"&kdt_id="+i},benefitcardClick(t,e){void 0===t&&(t={}),void 0===e&&(e={}),t.mobile||Object(a.a)("授权失败，请重试"),Object(r.a)().log(o),n.default.navigate({url:this.gotoUrl(e)})}}}},FSSn:function(t,e,i){i.d(e,"e",function(){return s}),i.d(e,"c",function(){return o}),i.d(e,"a",function(){return c}),i.d(e,"d",function(){return u}),i.d(e,"b",function(){return l});var a=i("Fcif"),r=i("US/N"),n=t=>Object(r.default)(Object(a.a)({withCredentials:!0},t)),s=t=>n({path:"/wscgoods/poster/goods.json",data:t}).then(t=>({imgUrl:t})),o=t=>Object(r.requestV2)({path:"/wscgoods/weapp-poster/goods.json",data:t,withCredentials:!0}),c=t=>Object(r.requestV2)({path:"/wscgoods/weapp/get-short-link.json",data:t,withCredentials:!0}),u=t=>n({path:"/wscgoods/poster/card/goods-v2",data:Object(a.a)({},t,{timestamp:+new Date})}),l=t=>n({path:"/wscshop/reservation/share",method:"POST",data:t})},GOJL:function(t,e,i){i.d(e,"b",function(){return r}),i.d(e,"a",function(){return n});var a=i("ONqW"),r=t=>{Object(a.a)().log({et:"view",ei:"new_user_coupon",en:"新人券模块曝光",params:{act_id:t}})},n=t=>{Object(a.a)().log({et:"view",ei:"click_new_user_coupon",en:"点击领券",params:{act_id:t}})}},Hb1V:function(t,e,i){i.d(e,"a",function(){return r}),i.d(e,"d",function(){return n}),i.d(e,"c",function(){return s}),i.d(e,"b",function(){return o});var a=i("3tyi");function r(t){var{goods:e,platform:i,price:a,shareData:r}=t}var n=(t,e,i)=>{if(!t||!e)return!1;var r=i?Object(a.a)(t,i):t,n=i?Object(a.a)(e,i):e;return Object.keys(r).length===Object.keys(n).length&&Object.keys(r).every(t=>r[t]===n[t])},s=(t,e)=>{if(t=(t=t.replace(/\/pages\//,"/packages/")).replace(/\/detail\//,"/share/"),!e)return t;var i=t.split("?");return i[0].replace(/\/share\/.*/,"/share/"+e)+(i[1]?"?"+i[1]:"")},o=["alias","umpAlias","umpType","activityId","activityType","offlineId","shareType"]},JEAk:function(t,e,i){i.d(e,"a",function(){return a});var a=["theme-warm","theme-hot","theme-cold"]},RIHA:function(t,e,i){i.d(e,"b",function(){return n}),i.d(e,"a",function(){return s});var a=1,r=2,n=t=>{var{preferentialType:e,description:i=""}=t,n="",s="";if(e===a){var o=i.match(/\d+(\.\d+)?\S*$/g);n=o?o[0]:"",s=i.replace(n,"")}else e===r&&(s=i.slice(0,1),n=i.slice(1));return{contentNormal:s,contentHighLight:n}},s=function(t){void 0===t&&(t={});var{activityAlias:e,preferentialType:i}=t;return{bizCode:3,bizSubCode:i===r?0:1,activityKey:e}}},S0oj:function(t,e,i){i.d(e,"a",function(){return a});var a={inheritAttrs:!1,mixins:[i("KrsW").b.externalClassesMixin(["custom-class"])],props:{bulletKey:{type:Number,default:0},isPlaying:{type:Boolean,default:!0},top:{type:Number,default:0},left:{type:Number,default:0},sourceData:{type:Object,default:()=>({})},maxTextLength:{type:Number,default:20}},computed:{emotionUrl(){var t;return null==(t=this.sourceData.extra)?void 0:t.emotion}},methods:{updateBullet(t){this.$emit("update",t)}}}},UfCC:function(t,e,i){i.d(e,"b",function(){return n}),i.d(e,"a",function(){return s});var a=i("US/N"),r=i("ONqW");function n(t){var{kdtId:e,activityId:i,activityAlias:n,shareTag:s}=t;return Object(r.a)().log({et:"custom",ei:"visit_share_activity",en:"被分享人登录访问",params:{activityId:i,kdtId:e,shareTag:s}}),Object(a.default)({path:"/wscgoods/activity-api/join-share-benefit.json",method:"POST",data:{activityAlias:n,kdtId:e,shareTag:s},withCredentials:!0})}var s=t=>Object(a.default)({path:"/wscump/collage/groupon/can-join-group.json",data:t})},Wzyf:function(t,e,i){i.d(e,"a",function(){return u}),i.d(e,"b",function(){return l});var a=i("JijB"),r=i.n(a),n=i("w2Y9"),s=i.n(n),o=(i("9ZMt"),i("YeA1")),c=i("+66q"),u=t=>{var{key:e="",title:i="",desc:a="",endAt:n="",startAt:s="",matchIdentityType:o,activityLeadInMembershipInfo:u={},overlayCopywriting:l="",identities:d}=t,{goodsListV2:h=[]}=t,f="";if(s&&n)try{n=r()(n.replace(/[-.]/g,"/"),"YYYY.MM.DD"),f=(s=r()(s.replace(/[-.]/g,"/"),"YYYY.MM.DD"))+"-"+n}catch(t){}var p=i||"",m=i||"",v=null,g=!1;if(e===c.h.CASHBACK_PRO){var{cashbackEnd:y,cashbackMethod:b}=t;p="random"===b?"最高返"+y+"%":"返"+y+"%",v="showCashBackRule",g=!0,m=""}else if([c.h.PRESENT,c.h.MEET_SEND].includes(e)){var{presentOutList:w=[]}=t;a="";var k=w.length;w.forEach((t,e)=>{var{presentPrefix:i,presentSuffix:r,chosenPresentsNum:n}=t,s=n?i.concat("送"+n+"种赠品"):i,o="";-1!==s.indexOf("赠品")&&r?o+="、":o+="",a+=""+s+o+r+(e===k-1?"":"；")||""}),g=!0}else /secondHalfDiscount|bale|plusBuy|postage/i.test(e)&&(m="",g=!0);(o||0===o)&&(g=!0);return{disabled:!1,hasShowcase:!1,headValue:p,condition:"",title:a,valid:f,type:e,actionText:"",tag:m,eventName:v,hasExtraDesc:g,goodsList:h.slice(0,3),matchIdentityType:o,activityLeadInMembershipInfo:u,overlayCopywriting:l,identities:d}};function l(t,e){var i,{guideType:a,guideTargetAlias:r}=t,n="",c=getCurrentPages(),u=c[c.length-1]||{},l=u.route||"",d={guideType:"goods",kdt_id:e,redirectUrl:s.a.add(l,u.options)};1===a?n=s.a.add("https://h5.youzan.com/wscuser/levelcenter/fill?levelType=1",d):2===a?n=s.a.add("https://cashier.youzan.com/pay/wscuser_paylevel?alias="+r,d):3===a&&(n=s.a.add("https://h5.youzan.com/wscuser/scrm/benefitcard?card_alias="+r,d)),n=s.a.add("pages/common/webview-page/index",{url:n}),null==(i=Object(o.a)())||i.dmc.navigate(n)}},XV13:function(t,e,i){i.d(e,"a",function(){return o});var a=i("Fcif"),r={1:"comment-o"},n={1:"好评内容"},s={1:t=>{var e=t.tags.map(t=>"“"+t+"”").join("");return t.userCount+"人评价"+e}},o=t=>{var{tagType:e}=t;return Object(a.a)({icon:r[e],content:s[e](t),typeName:n[e]},t)}},"YXd/":function(t,e,i){e.a={props:{value:{type:Boolean,default:!1}},data(){return{showModal:this.value}},watch:{value(t){this.showModal=t},showModal(t){this.$emit("input",t)}},methods:{handleCloseModal(){this.showModal=!1,this.$emit("close")}}}},Ysif:function(t,e,i){var a=i("eijD"),r=i("w2Y9"),n=i.n(r),s=i("YeA1"),o=i("ONqW"),c=i("Wzyf"),u={et:"view",ei:"ld_member_show",en:"限时折扣进行中会员引导"},l={et:"view",ei:"ld_member_before_show",en:"限时折扣预告会员引导"},d={et:"click",ei:"ld_member_click",en:"限时折扣会员引导点击"},h={et:"click",ei:"ld_ump_member_click",en:"限时折扣会员活动风点击"},f={et:"view",ei:"ld_ump_member_show",en:"限时折扣活动风会员引导"};e.a={methods:{discountLogView(t){setTimeout(()=>{var{isStarted:e,cardShow:i}=this.opt||{},a=t;a=i?e?u:l:{et:"view",ei:"goodsdetail_mj",en:"商详页入会组件曝光"},Object(o.a)().log(a)},500)},submitClickLogger(t){return new Promise(e=>{var{cardShow:i}=this.opt||{},a=t||(i?d:{et:"click",ei:"click_lead_membercenter",en:"商详页_引导办卡/办会员点击"});Object(o.a)().log(a),setTimeout(()=>e(),800)})},discountClick(t){var e=this;return Object(a.a)(function*(){var i,a,r,o,u,l;if(null!=(i=e.opt)&&i.mobile){var d=n.a.add(e.$getPageRoute(),e.$getPageQuery()),f=(null==(a=e.opt)||null==(r=a.recommendedPriceModel)?void 0:r.cardUrl)||"";if(null!=(o=e.opt)&&null!=(u=o.extraAction)&&u.supportFastJoin)e.opt.extraAction.fastJoin();else{if("timeLimitedDiscount"===t){var{activityLeadInMembershipInfo:p={},kdtId:m}=e.opt||{};return Object(c.b)(p,m),void(yield e.submitClickLogger(h))}if(yield e.submitClickLogger(),f.indexOf("packages/levelcenter/plus/index")>-1){var v;null==(v=Object(s.a)())||v.dmc.navigate(f)}else{var g={guideType:"goods",redirectUrl:d},y=n.a.get("src",f,!0);y&&(f=y),null==(l=Object(s.a)())||l.dmc.navigate(n.a.add(f,g))}}}else e.reload()})()},timeLimitedDiscountClick(){var t=this;return Object(a.a)(function*(){t.discountClick("timeLimitedDiscount")})()},timeLimitedDiscountLogView(){this.discountLogView(f)}}}},ZLeP:function(t,e,i){i.d(e,"a",function(){return a}),i.d(e,"b",function(){return o});var a,r=i("KEq0"),n=i.n(r);!function(t){t[t.BuyAction=0]="BuyAction",t[t.EvaluateAction=1]="EvaluateAction",t[t.EvaluateContent=2]="EvaluateContent",t[t.ViewAction=3]="ViewAction"}(a||(a={}));var s="https://img01.yzcdn.cn/upload_files",o=[s+"/2021/12/16/FulLhw12J84boO8MoJOP2lCG4pKd.gif",s+"/2021/12/16/FpIOFOVv8XIZO-sbA2qbiJAusISG.gif",s+"/2021/12/16/ForMaFV8rTIiUU5Z-0NDXNajBvC7.gif"].map(t=>n()(t,"!origin.webp"))},aury:function(t,e,i){i.d(e,"a",function(){return a});var a={[1]:"开通免费会员，立享专属优惠",[2]:"开通指定付费会员，立享专属优惠",[3]:"开通权益卡，立享专属优惠"}},bR0K:function(t,e,i){i.d(e,"a",function(){return r});var a=i("Fcif");function r(t){return t.map(t=>Object(a.a)({},t,{alias:t.alias,type:"simple",layout:"vertical",corner:"rect",align:"left",imgOpt:{src:t.imageUrl},titleOpt:{vMargin:0,hMargin:0,titleFontSize:14,titleFontWeight:500,titleExtraStyle:{height:"34px"},title:t.title,titleTags:t.showTags,bgColor:"transparent"},priceOpt:{price:(t.price/100).toFixed(2),tagGap:2,fontWeight:600,decimalFontWeight:600}}))}},bzce:function(t,e,i){i.d(e,"a",function(){return u}),i.d(e,"b",function(){return l});var a=i("Fcif"),r=i("KEq0"),n=i.n(r),s=(n()("public_files/d33b973450f089c4d3e820ec17ae1fdd.png","small"),{type:"copy",name:"小程序链接",desc:"分享到朋友圈",icon:n()("upload_files/2021/12/23/FqEcC8EgFgzLdVzyxsQE1UyVzqly.png","small")}),o={type:"poster",name:"生成海报",icon:n()("public_files/283714a55084094b31e331a11caa8b13.png","small")},c={type:"native",name:"分享给好友",icon:n()("public_files/a516f2ff09bb59f086dc2b6643b9472b.png","small")},u=[Object(a.a)({},c),s,o],l={baidumini:{name:"百度分享",icon:n()("public_files/58c5718e3497a9f49b7cc34c7978db2c.png","small"),desc:"需好友下载百度App"},ttapp:{name:"分享到抖音",icon:n()("public_files/71c7428fa11ca43c0a1da282acf781bc.png","small")},alipay:{name:"分享到支付宝",icon:n()("public_files/25f6dc47d89621f157a6acdffd4f7240.png","small")},qq:{name:"分享到QQ",icon:n()("public_files/bd382c10134762906254f0fac6cebda4.png","small")}};n()("upload_files/2022/04/06/FmIkakC8t49nzVEtM8pfW3UVfWVk.png","small")},c2Og:function(t,e,i){i.d(e,"a",function(){return r}),i.d(e,"b",function(){return n});var a=i("US/N");function r(t){var{kdtId:e,activityAlias:i}=t;return Object(a.default)({path:"/wscgoods/activity-api/get-share-tag.json",data:{activityAlias:i,kdtId:e}})}function n(t){var{seActivity:e,hasLogin:i,kdtId:a,alias:r}=t,n=i?"":"登录后",{rewardText:s,rewardName:o,rewardTimesLimitText:c,activityId:u,shareNum:l}=e;return{linkText:(c?c+",":"")+" 查看详情",preText:n+"分享"+l+"位好友可得",text:s,textStyle:"position: relative;top: 1px;font-size: 20px;color: #ee0a24;font-weight: 500;",subText:o,alignLeft:!0,iconProps:{size:"18px",color:"#DE373E",name:"https://b.yzcdn.cn/public_files/4be833507d5d019bc3fde956b2588392.png"},link:{pageName:"ShareEncourage",query:{kdtId:a,alias:r,activityId:u}},loggerParams:{share_benefit_id:u},hasLogin:i}}},dLlk:function(t,e,i){i.d(e,"a",function(){return r});var a=i("US/N");function r(t,e,i,r){return void 0===i&&(i=1),void 0===r&&(r=10),Object(a.requestUseCdn)({path:"/wscgoods/getItemTransactionRecords.json",data:{goodsId:t,rootKdtId:e||"",page:i,perpage:r},withCredentials:!0})}},eDYq:function(t,e,i){i.d(e,"a",function(){return n}),i.d(e,"b",function(){return s});for(var a=[],r=0;r<33;r++)a.push(r);var n={0:["每天送达","工作日送达","周末每天送达","隔天送达"],1:["","每周一","每周二","每周三","每周四","每周五","每周六","每周日"],2:a.map(t=>32===t?"每月最后一天":"每月"+t+"号")},s={0:"每天",1:"每周",2:"每月"}},fSjc:function(t,e,i){var a;i.d(e,"b",function(){return n}),i.d(e,"a",function(){return s}),function(t){t[t.AlgorithmBeautify=10]="AlgorithmBeautify",t[t.Cutting=20]="Cutting",t[t.Watermark=30]="Watermark"}(a||(a={}));var r=i("XKO5");function n(t,e,i,r){var n,s=t;t&&r&&null!=(n=r.ext)&&n.imageProcessEvents&&(s=function(t){if(t&&Array.isArray(t)){var e=!1,i=!1;return t.forEach(t=>{t===a.AlgorithmBeautify?e=!0:t===a.Watermark&&(i=!0)}),!(e&&!i)&&(!(!i||e)||!(!e||!i)||void 0)}}(r.ext.imageProcessEvents)?t:e);return s}function s(t){var e={};if(t){var{cardType:i,ext:a={}}=t;e.card_type=i;var n=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return e.map(t=>(t||[]).filter(t=>Object(r.b)(t)).join(",")).join("|")}(a.imageProcessEvents,a.imageProcessEventExs);n&&(e.img_ps=n)}return e}},gycV:function(t,e,i){i.d(e,"a",function(){return s});var a=i("q29p"),r=i.n(a);function n(t){return new Date(t.getFullYear(),t.getMonth(),t.getDate())}function s(t,e){void 0===e&&(e=new Date);var i=new Date(t),a=i.getTime();if(!a)return"";if(a>=n(e)){var s=e.getTime()-a;switch(!0){case s<0:return r()(i,"YYYY-MM-DD HH:mm:ss");case s<6e4:return"刚刚";case s<36e5:return Math.floor(s/6e4)+" 分钟前";default:return Math.floor(s/36e5)+" 小时前";}}return a>=new Date(n(e)-864e5)?"昨天":a>=function(t){return new Date(t.getFullYear(),0,1)}(e)?r()(i,"MM-DD HH:mm:ss"):r()(i,"YYYY-MM-DD HH:mm:ss")}},jBaK:function(t,e,i){i.d(e,"b",function(){return s}),i.d(e,"a",function(){return o}),i.d(e,"c",function(){return c});var a=i("Fcif"),r=i("lCVF"),n=i.n(r);function s(t,e){var{itemPreOrderModel:i}=e;if(null!=i&&i.day)for(var{monthDataList:a=[]}=t,r=0;r<a.length;r++)for(var{year:n,month:s}=a[r],{days:o}=a[r],c=0;c<o.length;c++){var u=o[c],{isEnable:l,date:d}=u;if(l){var h=i.time.split(":"),f=new Date(n,s-1,d-i.day,h[0],h[1],h[2]);new Date().getTime()>=f.getTime()&&(u.isEnable=0,u.header="",u.footer="")}}}function o(t,e){var i={months:[]};var r=t.nearlyFourMonthMinPriceMap,o=Object.keys(r);return i.months=[],i.monthDataList=o.map(e=>{var[s,o]=e.split("-"),c=r[e],[u,l]=function(e,i){for(var r,s,o=t.ecardPriceCalendarModelMap,c=new Date(e,i,0).getDate(),u=[],l=1/0,d=1;d<=c;d++){var h=o[e+"-"+i+"-"+(d>9?d:"0"+d)],f=(r=h.activityPrice,s=h.originPrice,void 0===r?s:r);n()(f)&&(l=f>l?l:f,f="¥"+n()(f));var p="";h.stockNum>0?p="余"+h.stockNum:0===h.stockNum&&(p="已售罄",h.isEnable=!1),u.push(Object(a.a)({},h,{date:d,activeHeader:h.stockNum<50,header:p,footer:f||"",id:h.stockDate}))}return[l,u]}(s,o);return i.months.push({name:+o,year:+s,price:c,label:-1===c?"已售罄":"¥"+n()(u)+"起"}),{year:s,month:o,days:l}}),i.monthDataList.sort((t,e)=>new Date(t.year,t.month)>new Date(e.year,e.month)?1:-1),s(i,e),i}function c(t,e){for(var i=new Date,a=i.getMonth(),r=i.getFullYear(),o="¥"+n()(t),c={months:[],monthDataList:[]},{months:u,monthDataList:l}=c,d=0;d<4;d++){var h=a+d+1,f=r;h>12&&(h-=12,f+=1);var p=new Date(f,h,0).getDate();u.push({name:h,year:f,price:o,label:o+"起"});var m=[];l.push({year:f,month:h,days:m});for(var v=1;v<=p;v++){var g=new Date(f,h-1,v,23,59,59)>=i;m.push({date:v,isEnable:g,footer:g?o:"",id:"m-"+f+"-"+h+"-"+v})}}return s(c,e),c}},kFjl:function(t,e,i){i.d(e,"a",function(){return o});var a=i("BANk"),r=(i("882d"),i("US/N"));function n(){}function s(t){var{file:e}=t,i=t.success||n,s=t.fail||n,o=t.progress||n;!function(t){var e=t.success||n,i=t.fail||n;Object(r.default)({path:"/wscshop/token/upload-image.json",withCredentials:!0}).then(t=>e(t.token)).catch(i)}({success(r){!function(t){var{file:e,imgFile:i,uploadToken:r,success:s,progress:o,fail:c}=t,u=Object(a.a)({url:"https://up.yzcdn.cn/",filePath:e,fileType:"image",fileName:"file",name:"file",formData:{token:r,"x:skip_save":1},success:t=>{try{t=JSON.parse(t.data)}catch(t){c({type:"yz:uploadFile",code:-99999,msg:"JSON解析错误"})}0==+t.code?s(t.data):c({type:"yz:uploadFile",code:t.code,msg:t.msg})},fail:t=>{c({type:"wx:uploadFile",code:-99999,msg:t.errMsg||t.errorMessage})}});o!==n&&u.onProgressUpdate(o)}({file:e,imgFile:t.imgFile,uploadToken:r,success:i,progress:o,fail:s})},fail(t){s(t)}})}function o(t){return s(t)}},"m0R/":function(t,e,i){i("US/N")},mC8k:function(t,e,i){i.d(e,"a",function(){return n});var a=i("ONqW"),r=()=>{};var n=function(t,e){var i;void 0===e&&(e={observeAll:!0}),i=t.createIntersectionObserver(e);var{observe:n}=i;return i.observe=function(t,e){return void 0===e&&(e=r),n.call(i,t,((t,e)=>function(i){Array.isArray(i)||(i=[i]),i=i.filter(t=>t.intersectionRatio>0);for(var{pushedLogList:r=[]}=e,n=[],s=0;s<i.length;s++){var o,c=i[s];o=c.dataset.viewlog,r.includes(o)||(n.push(c),r.push(o),o&&Object(a.a)().log(JSON.parse(o)))}e.pushedLogList=r,t(n)})(e,i))},i}},vGTa:function(t,e,i){i.d(e,"a",function(){return l});var a=i("Fcif");function r(t,e){return void 0===t&&(t=1),void 0===e&&(e=1e4),t+Math.floor((e-t)*Math.random())}class n{constructor(t){var{key:e=r(),track:i,width:a=0,top:n=0,left:s=9999,startTime:o=0,seen:c=!1,data:u}=t;this.track=i,this.key=e,this.width=a,this.top=n,this.left=s,this.nextKey=void 0,this.startTime=o,this.runtime=0,this.seen=c,this.data=u}set(t){Object.assign(this,Object(a.a)({},t))}setNext(t){this.nextKey=t}hasNext(){return!!this.nextKey}getData(){return{key:this.key,top:this.top,left:this.left,data:this.data}}}class s{constructor(t){this.delay=t,this.timerId=void 0}add(t){clearTimeout(this.timerId),this.timerId=setTimeout(t,this.delay)}clear(){clearTimeout(this.timerId),this.timerId=void 0}exists(){return!!this.timerId}}var o={offsetH:8,offsetV:8,bulletHeight:32,infinite:!1,loop:!1,speed:14,onUpdate:()=>{},onPlayChange:()=>{},onBulletView:()=>{}},c=0,u=1;class l{constructor(t){this.setOptions(t),this.cursor=-1,this.dataSet=[],this.bullets=[],this.isPlaying=!1,this.lastIsPlaying=!1,this.initialized=!1,this.__TRACK_TOP_MAP={},this.__BULLET_META_CACHE={};var e=2*this.options.speed;this.__walkTimer=new s(e),this.__restartTimer=new s(5e3)}setOptions(t){return this.options=Object(a.a)({},o,t),this.options}init(t){var{dataSet:e=[],viewWidth:i=0}=t;if(!this.initialized){if(!Array.isArray(e))throw new Error("[Danmaku] Dataset can't be empty.");this.dataSet=e,this.viewWidth=i;var{offsetV:a,bulletHeight:r}=this.options;this.__TRACK_TOP_MAP={[c]:0,[u]:a+r},this.resetBullets(),this.initialized=!0}}play(){if(!(this.isPlaying||this.dataSet.length<=0)){var t=()=>{if(this.__restartTimer.clear(),-1===this.cursor){if(this.bullets.push(this.prepareNextBullet(c),this.prepareNextBullet(u)),-1===this.cursor)return;return this.walkBullets(),this.emitPlayChange(!0),void this.__walkTimer.add(t)}if(this.bullets.length<=0)return this.resetBullets(),this.emitPlayChange(!1),void(this.options.loop&&this.__restartTimer.add(t));this.walkBullets(),this.__walkTimer.exists()||this.emitPlayChange(!0),this.__walkTimer.add(t)};setTimeout(t,0)}}pause(){this.clearTimers(),this.emitPlayChange(!1)}stop(){this.clearTimers(),this.resetBullets(),this.emitPlayChange(!1)}resume(){this.lastIsPlaying&&this.play()}refresh(t){var{viewWidth:e}=void 0===t?{}:t;this.viewWidth=e||this.viewWidth,this.emitUpdate()}destroy(){this.stop(),this.initialized=!1}clearTimers(){this.__walkTimer.clear(),this.__restartTimer.clear()}resetBullets(){this.bullets.splice(0,this.bullets.length),this.__BULLET_META_CACHE={},this.cursor=-1,this.emitUpdate()}createBullet(t,e){return new n({track:e,top:this.__TRACK_TOP_MAP[e],left:0,data:this.dataSet[t]})}prepareNextBullet(t){if(this.cursor>=this.dataSet.length-1){if(!this.options.infinite)return null;this.cursor=-1}return this.cursor+=1,this.createBullet(this.cursor,t)}updateBullet(t,e){this.__BULLET_META_CACHE[e]=Object(a.a)({},this.__BULLET_META_CACHE[e],t)}restoreBulletsTime(t){var e=Date.now();this.bullets.forEach(i=>{var{runtime:a}=i;if(!t){var r=i.startTime||e;a+=e-r}i.set({runtime:a,startTime:0})})}walkBullets(){for(var{offsetH:t,speed:e}=this.options,i=[],r=[],n=!1,s=Date.now(),o=0;o<this.bullets.length;o++){var c=this.bullets[o],{width:u,startTime:l}=c;u||(({width:u}=this.__BULLET_META_CACHE[c.key]||{}),u&&c.set({width:u})),l||(l=s,c.set({startTime:l}),n=!0);var d=Math.floor((c.runtime+s-l)/e);if(u>0){if(d>u+c.left+t+this.viewWidth+this.viewWidth){n=!0;continue}if(d>=0&&!c.hasNext()){var h=this.prepareNextBullet(c.track);if(h){var f=c.left+u+t;h.set({left:f,runtime:-(f-c.left)*e}),r.push(h),c.setNext(h.key),n=!0}}}!c.seen&&d>=10&&(c.set({seen:!0}),this.emit("onBulletView",Object(a.a)({},c.getData(),{index:o}))),i.push(c)}this.bullets=i.concat(r),n&&this.emitUpdate()}emit(t,e){return Promise.resolve().then(()=>{var i,a;return null==(i=(a=this.options)[t])?void 0:i.call(a,e)})}emitUpdate(){var t=this.bullets.map(t=>t.getData());this.emit("onUpdate",t)}emitPlayChange(t){var e=this.isPlaying;this.lastIsPlaying=e,this.isPlaying=t,this.restoreBulletsTime(t),t!==e&&this.emit("onPlayChange",t)}}},"xJ+J":function(t,e,i){i.d(e,"a",function(){return s}),i.d(e,"b",function(){return o});var a={meetReduce:"满减",meetSend:"实付满赠",present:"赠品",postage:"包邮",cashBack:"返现",cashbackPro:"返现",tuanCashBack:"团购返现",packageBuy:"优惠套餐",bale:"打包一口价",plusBuy:"加价购",supplierMeetReduce:"供货商满减",secondHalfDiscount:"第二件半价"},r=t=>JSON.stringify(t),n=(t,e,i)=>({coupon_name:t.title,discounted_price:t.headValue+t.unit,coupon_conditions:t.condition,index:e+1,source:i,component:"promotion_panel"}),s=(t,e,i)=>{var a=n(t,e,i);return{viewLog:r({et:"view",ei:"coupon_view",en:"优惠券曝光",params:a}),clickLog:{et:"click",ei:"coupon_click",en:"优惠券点击",params:a}}},o=(t,e,i)=>{var n=((t,e,i)=>({promotions_conditions:t.title,promotions_name:t.headValue,promotions_type:a[t.type]||t.type,index:e+1,source:i,component:"promotion_panel"}))(t,e,i);return{viewLog:r({et:"view",ei:"promotions_view",en:"促销活动曝光",params:n}),clickLog:{et:"click",ei:"promotio_click",en:"促销活动点击",params:n}}}},zGtj:function(t,e,i){i.d(e,"a",function(){return a});var a={INIT:0,FLAGSHIP:1,EXCLUSIVE:2,CHAIN:3,BOUTIQUE:4,SHOPPING:5,REJECT:99}}};
},{isPage:false,isComponent:false,currentFile:'packages/goods-core/c.js'});$gwx63_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_0 || [];
function gz$gwx63_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isProductLaunch']])
Z([3,'_tic'])
Z([3,'c65ec0'])
Z([[6],[[7],[3,'theme']],[1,'general']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isWaitSold']]],[1,50],[1,0]])
Z([1,false])
Z([3,'2'])
Z([3,'#dcdee0'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_0=true;
var x=['./packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'percentage',3,'showPivot',4,'strokeWidth',5,'trackColor',6],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'] = [$gwx63_XC_0, './packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'] = $gwx63_XC_0( './packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js";define("packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("b1uX",Object.assign({},require("~/v.js").modules,{b1uX:function(t,e,i){i.r(e);var r=i("q29p"),o=i.n(r),u=i("NHEX"),s=i.n(u),a={props:{opt:{type:Object,default:()=>({})}},data:()=>({}),computed:{themeVars(){var t;return(null==(t=this.opt)?void 0:t.themeVars)||""},theme(){var t;return(null==(t=this.opt)?void 0:t.theme)||{}},isWaitSold(){var t;return Boolean(null==(t=this.opt)?void 0:t.goodsActivity.waitToSold)},isProductLaunch:()=>!0,title(){return this.isWaitSold?"[预约中] 预约后商品将加入购物车，及时抢购哦":"[抢购中] 商品火热开售中，尽快加购下单哦"},desc(){var t,e;if(this.isProductLaunch){var i=s()(null==(t=this.opt)?void 0:t.goodsActivity,"waitToSold.startSoldTime"),{endTime:r}=null==(e=this.opt)?void 0:e.umpActivity.productLaunch;return"抢购时间："+o()(i,"YYYY.MM.DD HH:mm:ss")+" 至 "+o()(r,"YYYY.MM.DD HH:mm:ss")}}},created(){},ud:!0},d=i("9ZMt");e.default=d.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js'});require("packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js");$gwx63_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_1 || [];
function gz$gwx63_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'b065e'])
Z([[7],[3,'bgStyle']])
Z([3,'a7aad'])
Z([[6],[[6],[[7],[3,'opt']],[3,'showPrice']],[1,1]])
Z([[6],[[7],[3,'opt']],[3,'isRange']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([[7],[3,'countdown']])
Z([1,true])
Z(z[5])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_1=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_1_1()
var fE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',2,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(fE,cF)
var cI=_mz(z,'b',['bind:_init',5,'bind:change',1,'data-t',2,'time',3,'useSlot',4],[],e,s,gg)
_(fE,cI)
var oJ=_mz(z,'a',['bind:_init',10,'name',1],[],e,s,gg)
_(fE,oJ)
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.wxml'] = [$gwx63_XC_1, './packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.wxml'] = $gwx63_XC_1( './packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.js";define("packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("MuKx",Object.assign({},require("~/v.js").modules,{MuKx:function(t,e,r){r.r(e);var a={name:"ump-customer-card",props:{opt:{type:Object,default:()=>({})}},data(){return{countdown:this.opt.endAt-Date.now(),timeData:{}}},methods:{onChange(t){this.timeData=t}},computed:{bgStyle(){var{themeType:t}=this.opt;return"background-image: var(--theme-page-ump-activity-card-background,url('https://su.yzcdn.cn/limitDiscount/memberGuide/"+(t+1)+".png'))"},countDownText(){var{days:t,hours:e,minutes:r,seconds:a}=this.timeData;return t+"天"+e+":"+(r<10?"0"+r:r)+":"+(a<10?"0"+a:a)}}},u=r("9ZMt");e.default=u.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/customer-card-block/components/ump-customer-card/index.js");$gwx63_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_2 || [];
function gz$gwx63_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'position: relative; height: auto; width: 100%;'])
Z([[8],'next',[[8],'en',[1,'handleClick']]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([3,'separate'])
Z([[2,'==='],[[6],[[7],[3,'opt']],[3,'type']],[1,'timeLimitedDiscount']])
Z(z[2])
Z([[7],[3,'opt']])
Z(z[2])
Z([3,'arrow'])
Z([3,'height:13px; display:flex'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_2=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_2_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_mz(z,'c',['authTypeList',1,'bind:_init',1,'bind:next',2,'customStyle',3,'data-t',4,'kdtId',5,'type',6],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,8,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'b',['bind:_init',9,'opt',1],[],e,s,gg)
_(eN,bO)
}
else{eN.wxVkey=2
var oP=_mz(z,'a',['bind:_init',11,'name',1,'style',2],[],e,s,gg)
_(eN,oP)
}
eN.wxXCkey=1
eN.wxXCkey=3
eN.wxXCkey=3
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.wxml'] = [$gwx63_XC_2, './packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.wxml'] = $gwx63_XC_2( './packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.js";define("packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("F0RY",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{F0RY:function(e,t,i){i.r(t);var r=i("9ZMt"),s=i("Ew4R"),a=i("Ysif"),o=i("Nvad"),u={name:"benefit-card",mixins:[s.a,a.a],props:{opt:{type:Object,default:()=>({})}},computed:{mainText(){return Object(o.b)(this.opt.mainText)}},watch:{"opt.show":{handler(e){e&&this[this.opt.type+"LogView"]()},deep:!0}},methods:{reload(){r.default.$native.startPullDownRefresh()},handleClick(e){this[this.opt.type+"Click"](e,this.opt)}},ud:!0};t.default=r.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/customer-card-block/index.js");$gwx63_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_3 || [];
function gz$gwx63_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'show']],[[7],[3,'benefitData']]])
Z([[4],[[5],[1,'mobile']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'width:100%;'])
Z([[8],'next',[[8],'en',[1,'becomeFans']]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([3,'separate'])
Z([[6],[[7],[3,'benefitStatic']],[3,'actionText']])
Z([[7],[3,'benefitData']])
Z(z[2])
Z(z[3])
Z([[8],'become',[[8],'en',[1,'becomeFans']]])
Z([[6],[[7],[3,'benefitStatic']],[3,'iconText']])
Z([[6],[[7],[3,'benefitStatic']],[3,'identityText']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_3=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_3_1()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'b',['authTypeList',1,'bind:_init',1,'bind:next',2,'customStyle',3,'data-t',4,'kdtId',5,'type',6],[],e,s,gg)
var cT=_mz(z,'a',['actionText',8,'benefitData',1,'bind:_init',2,'bind:become',3,'data-t',4,'iconText',5,'identityText',6],[],e,s,gg)
_(fS,cT)
_(oR,fS)
}
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'] = [$gwx63_XC_3, './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'] = $gwx63_XC_3( './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js";define("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("2meh",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"2meh":function(t,e,a){a.r(e);var i=a("Fcif"),n=a("US/N"),s=a("9ZMt"),c=a("RIHA"),o=a("ONqW"),r={name:"FansBenefitBlock",props:{iconUrl:String,opt:{type:Object,default:()=>({})}},data:()=>({wecomFansBenefit:null,fansStaticData:{iconText:"店铺粉丝",actionText:"成为粉丝",identityText:"你已成为公众号粉丝"},wecomFansStaticData:{iconText:"加好友",actionText:"加好友",identityText:"你已添加好友"}}),computed:{benefitStatic(){return this.opt.wecomFansBenefit?this.wecomFansStaticData:this.fansStaticData},benefitData(){var{wecomFansBenefit:t,fansBenefit:e}=this.opt,a=t||e;return a?Object(i.a)({isFans:a.isFans},Object(c.b)(a)):null}},methods:{becomeFans(){if(this.opt.wecomFansBenefit)this.becomeWecomFriends();else{var t=this.$getPageQuery();this.$emit("follow",{extraData:Object(i.a)({},Object(c.a)(this.opt.fansBenefit)),feature:Object(i.a)({},t,{goodsAlias:this.opt.alias})})}},becomeWecomFriends(){var t;null==(t=Object(o.a)())||t.log({et:"click",ei:"gadd_click",en:"商品详情腰封企微加好友按钮点击"});var{wecomFansBenefit:{contactWay:e},alias:a,kdtId:i}=this.opt;if(e)return this.$emit("wecomBenefit",e),Object(n.default)({path:"/wscgoods/record-good-to-wecom.json",withCredentials:!0,data:{alias:a,kdtId:i}})}},ud:!0};e.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js");$gwx63_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_4 || [];
function gz$gwx63_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'margin-top: 12px'])
Z([[2,'!'],[[6],[[7],[3,'benefitData']],[3,'isFans']]])
Z([3,'_p'])
Z([3,'c9fee5'])
Z([[8],'tap',[[8],'en',[1,'become']]])
Z([3,'_tic'])
Z([3,'arrow'])
Z([3,'10'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_4=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_4_1()
var oV=_n('view')
_rz(z,oV,'style',0,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,1,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var lY=_mz(z,'a',['bind:_init',5,'name',1,'size',2],[],e,s,gg)
_(oX,lY)
_(cW,oX)
}
else{cW.wxVkey=2
}
cW.wxXCkey=1
cW.wxXCkey=3
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'] = [$gwx63_XC_4, './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'] = $gwx63_XC_4( './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js";define("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("jT+a",Object.assign({},require("~/v.js").modules,{"jT+a":function(e,t,i){i.r(t);var r={name:"UmpBenefit",props:{benefitData:Object,iconText:String,actionText:String,identityText:String},methods:{become(){this.$emit("become")}},ud:!0},n=i("9ZMt");t.default=n.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js'});require("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js");$gwx63_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_5 || [];
function gz$gwx63_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'show']],[[7],[3,'showContent']]])
Z([a,[1,'bfd17'],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'opt']],[3,'showPriceBlock']]],[1,'c08ebe'],[1,'']]])
Z([3,'c44492'])
Z([[7],[3,'isYuanUnit']])
Z([[2,'!'],[[7],[3,'isYuanUnit']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'c1bc50'])
Z([3,'height: 144px;width: 144px;position: absolute;'])
Z([[8],'next',[[8],'en',[1,'handleCouponClick']]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([3,'get_coupon'])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_5=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_5_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',1,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',2,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,3,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,4,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(e2,b3)
var o6=_mz(z,'a',['bind:_init',5,'bind:next',1,'class',2,'customStyle',3,'data-t',4,'kdtId',5,'scene',6,'type',7],[],e,s,gg)
_(e2,o6)
_(t1,e2)
}
t1.wxXCkey=1
t1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'] = [$gwx63_XC_5, './packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'] = $gwx63_XC_5( './packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js";define("packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+HlD",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"+HlD":function(t,e,o){o.r(e);var u=o("US/N"),s=o("AGZf"),n=o("GOJL"),c={name:"NewCustomerCoupon",props:{opt:{type:Object,default:()=>({})}},data:()=>({showContent:!0}),computed:{isYuanUnit(){return"元"===this.opt.unit},showDecimal(){return this.opt.value.includes(".")},couponPriceDecimal(){return this.opt.value.split(".")}},watch:{showNewCustomerCoupon(t){var e,{coupon:o={}}=this.umpActivity,{couponPreferenceModels:u=[]}=o;t&&Object(n.b)(null==(e=u[0])?void 0:e.id)}},methods:{handleCouponClick(){this.showContent=!1,Object(n.a)(this.opt.couponId),Object(u.default)({path:"/wscump/new-customer/send.json",data:{alias:this.opt.couponAlias}}).then(t=>{null!=t&&t.activityId?Object(s.a)("领取成功"):Object(s.a)(t.msg||"领取失败")}).catch(t=>{Object(s.a)(t.msg||"领取失败")})}},ud:!0},a=o("9ZMt");e.default=a.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js");$gwx63_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_6 || [];
function gz$gwx63_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'profit']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_6=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_6_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'] = [$gwx63_XC_6, './packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'] = $gwx63_XC_6( './packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/guide-promote/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js";define("packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1u8j",Object.assign({},require("~/v.js").modules,{"1u8j":function(r,e,u){u.r(e);var t={props:{profit:{type:Number,default:0}},ud:!0},s=u("9ZMt");e.default=s.default.component(t)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js");$gwx63_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_7 || [];
function gz$gwx63_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_7=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'] = [$gwx63_XC_7, './packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'] = $gwx63_XC_7( './packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/points-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/points-price/index.js";define("packages/goods-core/@y/gc/components/base-info-block/points-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ciMZ",Object.assign({},require("~/v.js").modules,{ciMZ:function(e,r,t){t.r(r);var u={props:{priceInfo:{type:Object,default:()=>({})}},ud:!0},c=t("9ZMt");r.default=c.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/points-price/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/points-price/index.js");$gwx63_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_8 || [];
function gz$gwx63_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'timeStr']])
Z([3,'_tic'])
Z([3,'ba13f'])
Z([3,'c28d8e'])
Z([3,'title'])
Z(z[1])
Z([3,'c9c374'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_8=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_8_1()
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'a',['bind:_init',1,'customClass',1],[],e,s,gg)
var lCB=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var aDB=_mz(z,'b',['bind:_init',5,'customClass',1,'hairline',2,'plain',3],[],e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
_(cAB,oBB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'] = [$gwx63_XC_8, './packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'] = $gwx63_XC_8( './packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/presale-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js";define("packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ApUY",Object.assign({},require("~/v.js").modules,{ApUY:function(e,t,r){r.r(t);var u={props:{opt:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({})}},computed:{timeStr(){var e,{shipTimeStr:t="",endTimeStr:r=""}=(null==(e=this.opt)?void 0:e.presale)||{};return""+r+(r?"，":"")+t}},ud:!0},p=r("9ZMt");t.default=p.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js");$gwx63_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_9 || [];
function gz$gwx63_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_9=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'] = [$gwx63_XC_9, './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'] = $gwx63_XC_9( './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js";define("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("TEIk",Object.assign({},require("~/v.js").modules,{TEIk:function(e,t,r){r.r(t);var u={name:"SkuNavItem",props:{url:String,isActive:{type:Boolean,default:!1}},methods:{handleSelectSkuNav(){this.$emit("click")}},ud:!0},a=r("9ZMt");t.default=a.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js'});require("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js");$gwx63_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_10 || [];
function gz$gwx63_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([3,'cf728'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'selectSkuNav']],[[8],'args',[[4],[[5],[1,0]]]]]])
Z([[2,'==='],[[6],[[7],[3,'opt']],[3,'current']],[1,0]])
Z([[6],[[7],[3,'opt']],[3,'goodsPic']])
Z([3,'key'])
Z([3,'sku'])
Z([[7],[3,'showSkuPictures']])
Z(z[7])
Z(z[2])
Z(z[3])
Z([[8],'tap',[[9],[[8],'en',[1,'selectSkuNav']],[[8],'args',[[4],[[5],[[2,'+'],[[7],[3,'key']],[[6],[[7],[3,'opt']],[3,'pictureLength']]]]]]]])
Z([[2,'==='],[[2,'+'],[[7],[3,'key']],[[6],[[7],[3,'opt']],[3,'pictureLength']]],[[6],[[7],[3,'opt']],[3,'current']]])
Z([[6],[[7],[3,'sku']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_10=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_10_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',1,e,s,gg)
var xIB=_mz(z,'a',['bind:_init',2,'bind:tap',1,'data-t',2,'isActive',3,'url',4],[],e,s,gg)
_(oHB,xIB)
var oJB=_v()
_(oHB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_mz(z,'a',['bind:_init',11,'bind:tap',1,'data-t',2,'isActive',3,'url',4],[],hMB,cLB,gg)
_(oNB,oPB)
return oNB
}
oJB.wxXCkey=4
_2z(z,9,fKB,e,s,gg,oJB,'sku','key','key')
_(bGB,oHB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'] = [$gwx63_XC_10, './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'] = $gwx63_XC_10( './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js";define("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+NEW",Object.assign({},require("~/v.js").modules,{"+NEW":function(t,e,u){u.r(e);var r=u("Fcif"),s=u("KEq0"),i=u.n(s),a={name:"SkuNav",props:{opt:{type:Object,default:()=>({})}},computed:{skuPictures(){return this.opt.skuPictures},showSkuPictures(){return this.skuPictures.map(t=>Object(r.a)({},t,{url:i()(t.url,"small")}))}},methods:{selectSkuNav(t){this.$emit("update",t)}},ud:!0},c=u("9ZMt");e.default=c.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js");$gwx63_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_11 || [];
function gz$gwx63_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_11=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'] = [$gwx63_XC_11, './packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'] = $gwx63_XC_11( './packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js";define("packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("85rM",Object.assign({},require("~/v.js").modules,{"85rM":function(r,e,u){u.r(e);var t=u("9ZMt");e.default=t.default.component({name:"EnjoyBuy",ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js");$gwx63_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_12 || [];
function gz$gwx63_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'baec6'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_12=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_12_1()
var tSB=_mz(z,'a',['bind:_init',0,'customClass',1,'hairline',1,'plain',2],[],e,s,gg)
_(r,tSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'] = [$gwx63_XC_12, './packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'] = $gwx63_XC_12( './packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/title-block/period/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js";define("packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("v6/3",Object.assign({},require("~/v.js").modules,{"v6/3":function(e,r,t){t.r(r);var u={name:"Period",props:{themeTag:{type:Object,default:()=>({})}},ud:!0},a=t("9ZMt");r.default=a.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js");$gwx63_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_13 || [];
function gz$gwx63_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showProductLaunch']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_13=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_13_1()
var bUB=_v()
_(r,bUB)
if(_oz(z,0,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'] = [$gwx63_XC_13, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'] = $gwx63_XC_13( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js";define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+nuS",Object.assign({},require("~/v.js").modules,{"+nuS":function(t,r,i){i.r(r);var e={props:{goodsActivity:Object,activity:Object},computed:{showProductLaunch(){return"productLaunch"===this.activity.type&&this.activity.reservationNum&&this.goodsActivity.waitToSold},formatNum(){var t=this.activity.reservationNum||0;return t<=999?t:t<=9999?"999+":Math.floor(t/1e4)+"w+"}},ud:!0},o=i("9ZMt");r.default=o.default.component(e)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js");$gwx63_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_14 || [];
function gz$gwx63_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCountDownTime']])
Z([3,'cbbb1'])
Z([[6],[[7],[3,'remainObj']],[3,'day']])
Z([[2,'!'],[[7],[3,'showMilliseconds']]])
Z(z[3])
Z([[7],[3,'showMilliseconds']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_14=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_14_1()
var xWB=_v()
_(r,xWB)
if(_oz(z,0,e,s,gg)){xWB.wxVkey=1
var oXB=_n('view')
_rz(z,oXB,'class',1,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,2,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,3,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,4,e,s,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(oXB,o2B)
if(_oz(z,5,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(oXB,c3B)
if(_oz(z,6,e,s,gg)){c3B.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
c3B.wxXCkey=1
_(xWB,oXB)
}
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'] = [$gwx63_XC_14, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'] = $gwx63_XC_14( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js";define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7Fer",Object.assign({},require("~/v.js").modules,{"7Fer":function(o,e,n){n.r(e);var r={name:"NomalCountDown",props:{remainObj:Object,countDownForced:Boolean,showCountDownTime:Boolean,showMilliseconds:Boolean},ud:!0},t=n("9ZMt");e.default=t.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js'});require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js");$gwx63_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_15 || [];
function gz$gwx63_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'d8cd8'])
Z([3,'#fff'])
Z([[7],[3,'percentage']])
Z([1,false])
Z([3,'rgba(0,0,0, 0.15)'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_15=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_15_1()
var l5B=_mz(z,'a',['bind:_init',0,'class',1,'color',1,'percentage',2,'showPivot',3,'trackColor',4],[],e,s,gg)
_(r,l5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'] = [$gwx63_XC_15, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'] = $gwx63_XC_15( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js";define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ltG6",Object.assign({},require("~/v.js").modules,{ltG6:function(t,e,r){r.r(e);var i={name:"StockCountDown",props:{remainObj:Object,activity:Object},computed:{countDownText(){var{remainDesc:t,day:e,hour:r,minute:i,second:n,milliseconds:o}=this.remainObj;return t+" "+(e?e+"天":"")+" "+r+":"+i+":"+n+"."+o},remainNum(){var t,e;return(null==(t=this.activity)||null==(e=t.spuStock)?void 0:e.stockNum)||0},totalStock(){var t,e;return(null==(t=this.activity)||null==(e=t.spuStock)?void 0:e.totalActivityStockNum)||0},percentage(){return this.totalStock?this.remainNum/this.totalStock*100:0}},ud:!0},n=r("9ZMt");e.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js'});require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js");$gwx63_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_16 || [];
function gz$gwx63_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c5074e '],[[2,'?:'],[[6],[[7],[3,'activity']],[3,'countDownForced']],[1,'c22ae'],[1,'']]])
Z([[6],[[7],[3,'activity']],[3,'isEnd']])
Z([[7],[3,'remainObj']])
Z([[7],[3,'showStockCountDown']])
Z([[7],[3,'activity']])
Z([3,'_tic'])
Z(z[2])
Z(z[5])
Z([[6],[[7],[3,'activity']],[3,'countDownForced']])
Z(z[2])
Z([[7],[3,'showCountDownTime']])
Z([[7],[3,'showMilliseconds']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_16=true;
var x=['./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_16_1()
var t7B=_n('view')
_rz(z,t7B,'class',0,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,1,e,s,gg)){e8B.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){e8B.wxVkey=2
var b9B=_n('view')
var o0B=_v()
_(b9B,o0B)
if(_oz(z,3,e,s,gg)){o0B.wxVkey=1
var xAC=_mz(z,'b',['activity',4,'bind:_init',1,'remainObj',2],[],e,s,gg)
_(o0B,xAC)
}
else{o0B.wxVkey=2
var oBC=_mz(z,'a',['bind:_init',7,'countDownForced',1,'remainObj',2,'showCountDownTime',3,'showMilliseconds',4],[],e,s,gg)
_(o0B,oBC)
}
o0B.wxXCkey=1
o0B.wxXCkey=3
o0B.wxXCkey=3
_(e8B,b9B)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
_(r,t7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'] = [$gwx63_XC_16, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'] = $gwx63_XC_16( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js";define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("c3UR",Object.assign({},require("~/v.js").modules,{c3UR:function(t,i,e){e.r(i);var n=e("Fcif"),a=e("DXqK"),s=e("+66q"),o=e("YeA1"),c=t=>!!t&&Object.keys(t).length>0,r={name:"ActivityCountDown",props:{goodsActivity:Object,umpPriceInfo:Object,activity:Object,sku:Object,alias:String,showCountDownTime:Boolean,showStockCountDown:Boolean},data(){var{activity:t,goodsActivity:i,umpPriceInfo:e}=this,n=t.nextCountdownEndTime||0,a=+t.current||+Date.now(),s=+Date.now(),o=this.getRemainObj({activity:t,goodsActivity:i,umpPriceInfo:e,currentTime:a,clientNowTime:s,nextCountdownEndTime:n});return{remainObj:o,nextCountdownEndTime:n,currentTime:a,clientNowTime:s,showMilliseconds:0==+o.hour&&!o.day}},watch:{activity(t){t&&c(this.activity)&&!this.activity.isEnd&&(this.nextCountdownEndTime=t.nextCountdownEndTime||0,this.timeRunner())},goodsActivity(t){t&&c(this.activity)&&!this.activity.isEnd&&this.timeRunner()}},created(){this.init()},destroyed(){this.hasDetached=!0,clearTimeout(this.tid),this.tid=null},methods:{init(){this.tid=null,c(this.activity)&&!this.activity.isEnd&&(this.nextCountdownEndTime=this.activity.nextCountdownEndTime||0,this.currentTime=+this.activity.current||+Date.now(),this.clientNowTime=+Date.now(),this.timeRunner())},handleAuctionPriceUpdate(){this.$emit("auctioin-price-update",{umpPriceInfo:this.umpPriceInfo,activity:this.activity})},getRemainObj(t){var{activity:i,goodsActivity:e,umpPriceInfo:o,currentTime:c,clientNowTime:r,nextCountdownEndTime:d}=t,{endTimeAt:u,type:h,countDownDesc:m=""}=i,v=c-r,y=Date.now(),l=u-(y+v),T="";if(h===s.a.HELP_DEPOSIT_EXPANSION){var{joinActivityStatus:w}=i,{preSaleEnd:E,preSaleStart:O,balanceDueStart:A}=e.presale,P=w===s.d.HELPING,p=w===s.d.NOT_PARTICIPATE&&E>y&&O<y;w===s.d.HELPING&&A<y||w===s.d.BALANCE_PAYMENT?T="距支付尾款结束还剩":P?T="距支付尾款开始还剩":p?(T="距定金支付截止还剩",l=E-y):T=m}else T=l>864e5?m.replace("仅剩","还剩"):m;if(h===s.a.AUCTION){var{endAt:D}=i;((t,i)=>{var{endPrice:e}=t,{minPrice:n}=i;return n<=e})(i,o)?(T="距结束还剩",l=D-y):(T="距下次降价",l=d-y)}h===s.a.PRODUCT_LAUNCH&&(T=e.waitToSold?"距预约结束仅剩":"火热开售中");var C=Object(a.c)(l).strData;return Object(n.a)({},C,{remain:l,remainDesc:T,day:+C.day,milliseconds:"0"+C.hundredMilliseconds})},timeRunner(){var{type:t}=this.activity;if(t!==s.a.HELP_DEPOSIT_EXPANSION||this.goodsActivity.presale){clearTimeout(this.tid);var i=this.getRemainObj({activity:this.activity,goodsActivity:this.goodsActivity,umpPriceInfo:this.umpPriceInfo,currentTime:this.currentTime,clientNowTime:this.clientNowTime,nextCountdownEndTime:this.nextCountdownEndTime});if(this.remainObj=i,this.showMilliseconds=0==+i.hour&&!i.day,i.remain<=0){(()=>{if(this.activity.isStarted&&(this.activity.isEnd=!0),t!==s.a.AUCTION||"SOLD_OUT"!==this.activity.status){var i=this.$getPageQuery();Object(o.a)().dmc.navigate("GoodsDetail",Object(n.a)({alias:this.alias},i))}})()}else{var e=i.day?500:50;this.tid=setTimeout(this.timeRunner.bind(this),e)}}}}},d=e("9ZMt");i.default=d.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js'});require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js");$gwx63_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_17 || [];
function gz$gwx63_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'ee668'])
Z([[7],[3,'closeIcon']])
Z([3,'top-left'])
Z([[7],[3,'nested']])
Z([3,'showModal'])
Z([3,'commonPopRef'])
Z([1,true])
Z([3,'bottom'])
Z(z[8])
Z(z[8])
Z([[7],[3,'showModal']])
Z([[7],[3,'title']])
Z([[2,'!'],[[7],[3,'nested']]])
Z(z[0])
Z(z[1])
Z(z[8])
Z([3,'ed658'])
Z([3,'color: var(--main-text, #fff); background: var(--main-bg, #323233); border: 1px solid var(--main-bg, #323233);'])
Z([[8],'tap',[[8],'en',[1,'handleCloseModal']]])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_17=true;
var x=['./packages/goods-core/@y/gc/components/common-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_17_1()
var cDC=_mz(z,'a',['bind:_init',0,'bind:input',1,'class',1,'closeIcon',2,'closeIconPosition',3,'closeable',4,'data-model-id',5,'data-ref',6,'lockScroll',7,'position',8,'round',9,'safeAreaInsetBottom',10,'value',11],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,13,e,s,gg)){hEC.wxVkey=1
}
var cGC=_n('slot')
_(cDC,cGC)
var oFC=_v()
_(cDC,oFC)
if(_oz(z,14,e,s,gg)){oFC.wxVkey=1
var oHC=_mz(z,'b',['bind:_init',15,'bind:tap',1,'block',2,'customClass',3,'customStyle',4,'data-t',5,'round',6],[],e,s,gg)
_(oFC,oHC)
}
hEC.wxXCkey=1
oFC.wxXCkey=1
oFC.wxXCkey=3
_(r,cDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/common-popup/index.wxml'] = [$gwx63_XC_17, './packages/goods-core/@y/gc/components/common-popup/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/common-popup/index.wxml'] = $gwx63_XC_17( './packages/goods-core/@y/gc/components/common-popup/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/common-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/common-popup/index.js";define("packages/goods-core/@y/gc/components/common-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("LlOG",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{LlOG:function(e,t,r){r.r(t);var n={name:"CommonPop",mixins:[r("YXd/").a],props:{button:{type:String,default:""},title:String,nested:Boolean,styles:{type:String,default:""},closeIcon:{type:String,default:"arrow-left"}},ud:!0},o=r("9ZMt");t.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/common-popup/index.js'});require("packages/goods-core/@y/gc/components/common-popup/index.js");$gwx63_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_18 || [];
function gz$gwx63_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c0cd9b '],[[7],[3,'customClass']]])
Z([[7],[3,'selectorId']])
Z([a,[3,'top:'],[[2,'+'],[[7],[3,'top']],[1,'px']],[3,'; left:'],[[2,'+'],[[7],[3,'left']],[1,'px']]])
Z([3,'header'])
Z([[7],[3,'useContentSlot']])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_18=true;
var x=['./packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_18_1()
var aJC=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var eLC=_n('slot')
_rz(z,eLC,'name',3,e,s,gg)
_(aJC,eLC)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,4,e,s,gg)){tKC.wxVkey=1
var bMC=_n('slot')
_rz(z,bMC,'name',5,e,s,gg)
_(tKC,bMC)
}
else{tKC.wxVkey=2
}
tKC.wxXCkey=1
_(r,aJC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'] = [$gwx63_XC_18, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'] = $gwx63_XC_18( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/danmaku/danmaku-item/base";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js";define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/mg8",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"/mg8":function(t,e,i){i.r(e);var s={name:"DanmakuBaseItem",mixins:[i("S0oj").a],props:{useContentSlot:{type:Boolean,default:!1},offsetWidth:{type:Number,default:0}},computed:{selectorId(){return"danmaku_item_"+this.bulletKey}},mounted(){var t=this.$watch("isPlaying",()=>{this.update().then(()=>{t(),t=null}).catch(()=>{})},{immediate:!0})},methods:{update(){return this.$_isUpdating?Promise.reject(0):(this.$_isUpdating=!0,this.getRect().then(t=>{var{width:e}=t;return this.updateBullet({key:this.bulletKey,bullet:{width:e}}),this.$_isUpdating=!1,!0}).catch(t=>{throw this.$_isUpdating=!1,t}))},getRect(){return new Promise((t,e)=>{setTimeout(()=>{this.createSelectorQuery().select("#"+this.selectorId).boundingClientRect(i=>{var s=null==i?void 0:i.width;s?t(s):e(0)}).exec()},140)}).then(t=>({width:t+this.offsetWidth}))}},ud:!0},r=i("9ZMt");e.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js'});require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js");$gwx63_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_19 || [];
function gz$gwx63_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'bulletKey']])
Z([[2,'+'],[[2,'+'],[1,'text-danmaku '],[[2,'?:'],[[7],[3,'emotionUrl']],[1,'c90db6 '],[1,' ']]],[[7],[3,'customClass']]])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[2,'?:'],[[7],[3,'emotionUrl']],[1,9],[1,0]])
Z([[7],[3,'sourceData']])
Z([[7],[3,'top']])
Z([[7],[3,'emotionUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_19=true;
var x=['./packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_19_1()
var xOC=_mz(z,'a',['bind:_init',0,'bind:update',1,'bulletKey',1,'customClass',2,'data-t',3,'isPlaying',4,'left',5,'maxTextLength',6,'offsetWidth',7,'sourceData',8,'top',9],[],e,s,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,11,e,s,gg)){oPC.wxVkey=1
}
oPC.wxXCkey=1
_(r,xOC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'] = [$gwx63_XC_19, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'] = $gwx63_XC_19( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js";define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("oJS5",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{oJS5:function(e,r,u){u.r(r);var t={name:"DanmakuTextItem",mixins:[u("S0oj").a],ud:!0},a=u("9ZMt");r.default=a.default.component(t)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js'});require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js");$gwx63_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_20 || [];
function gz$gwx63_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'bulletKey']])
Z([[2,'+'],[1,'view-danmaku '],[[7],[3,'customClass']]])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[7],[3,'sourceData']])
Z([[7],[3,'top']])
Z([3,'c4de8a'])
Z([3,'header'])
Z([[2,'>'],[[6],[[6],[[7],[3,'sourceData']],[3,'extra']],[3,'buyerCount']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_20=true;
var x=['./packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_20_1()
var cRC=_mz(z,'a',['bind:_init',0,'bind:update',1,'bulletKey',1,'customClass',2,'data-t',3,'isPlaying',4,'left',5,'maxTextLength',6,'sourceData',7,'top',8],[],e,s,gg)
var hSC=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,12,e,s,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
_(cRC,hSC)
_(r,cRC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'] = [$gwx63_XC_20, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'] = $gwx63_XC_20( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js";define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("GZ0h",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{GZ0h:function(e,r,u){u.r(r);var a={name:"DanmakuViewItem",mixins:[u("S0oj").a],ud:!0},i=u("9ZMt");r.default=i.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js'});require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js");$gwx63_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_21 || [];
function gz$gwx63_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'type']],[[7],[3,'ViewAction']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'bulletKey']])
Z([[7],[3,'themeClass']])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[7],[3,'sourceData']])
Z([[7],[3,'top']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_21=true;
var x=['./packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_21_1()
var oVC=_n('view')
var lWC=_v()
_(oVC,lWC)
if(_oz(z,0,e,s,gg)){lWC.wxVkey=1
var aXC=_mz(z,'b',['bind:_init',1,'bind:update',1,'bulletKey',2,'customClass',3,'data-t',4,'isPlaying',5,'left',6,'maxTextLength',7,'sourceData',8,'top',9],[],e,s,gg)
_(lWC,aXC)
}
else{lWC.wxVkey=2
var tYC=_mz(z,'a',['bind:_init',11,'bind:update',1,'bulletKey',2,'customClass',3,'data-t',4,'isPlaying',5,'left',6,'maxTextLength',7,'sourceData',8,'top',9],[],e,s,gg)
_(lWC,tYC)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
lWC.wxXCkey=3
_(r,oVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'] = [$gwx63_XC_21, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'] = $gwx63_XC_21( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/danmaku/danmaku-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js";define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NvtD",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{NvtD:function(e,t,a){a.r(t);var r=a("Fcif"),u=a("S0oj"),s=a("JEAk"),n=a("ZLeP"),i={name:"DanmakuItem",mixins:[u.a],data:()=>Object(r.a)({},n.a),computed:{type(){return this.sourceData.type},themeClass:()=>s.a[~~(Math.random()*s.a.length)]},ud:!0},m=a("9ZMt");t.default=m.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js'});require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js");$gwx63_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_22 || [];
function gz$gwx63_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bullet'])
Z([[7],[3,'bullets']])
Z([3,'key'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[6],[[7],[3,'bullet']],[3,'key']])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[6],[[7],[3,'bullet']],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[6],[[7],[3,'bullet']],[3,'data']])
Z([[6],[[7],[3,'bullet']],[3,'top']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_22=true;
var x=['./packages/goods-core/@y/gc/components/danmaku/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_22_1()
var b1C=_v()
_(r,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_mz(z,'a',['bind:_init',3,'bind:update',1,'bulletKey',2,'data-t',3,'isPlaying',4,'left',5,'maxTextLength',6,'sourceData',7,'top',8],[],o4C,x3C,gg)
_(f5C,h7C)
return f5C
}
b1C.wxXCkey=4
_2z(z,1,o2C,e,s,gg,b1C,'bullet','index','key')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/index.wxml'] = [$gwx63_XC_22, './packages/goods-core/@y/gc/components/danmaku/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/index.wxml'] = $gwx63_XC_22( './packages/goods-core/@y/gc/components/danmaku/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/danmaku/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/danmaku/index.js";define("packages/goods-core/@y/gc/components/danmaku/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("9JKj",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"9JKj":function(t,e,i){i.r(e);var a=i("Fcif"),n=i("MLLI"),s=i("KrsW"),o=i("ONqW"),u=i("vGTa"),l=i("3Hzb"),r=i("ZLeP"),d=(i("m0R/"),function(t){void 0===t&&(t=[]);var e={[r.a.BuyAction]:"buy_action_count",[r.a.EvaluateAction]:"evaluate_action_count",[r.a.EvaluateContent]:"evaluate_content_count",[r.a.ViewAction]:"view_action_count"},i=t.reduce((t,i)=>{var{type:a}=i;return t[e[a]]=(t[e[a]]||0)+1,t},{});return Object(a.a)({},i,{total_count:t.length})}),h={name:"Danmaku",mixins:[s.b.externalClassesMixin(["custom-class"])],props:{source:{type:Array,required:!0,default:()=>[]},visible:{type:Boolean,default:!0},offsetTop:{type:Number,default:0},customClass:{type:String},minCount:{type:Number,default:6},maxTextLength:{type:Number,default:20},textProp:{type:String,default:"content"},autoPlay:{type:Boolean,default:!0},opt:{type:Object,default:()=>({})}},data:()=>({bullets:[],initializing:!1,initialized:!1,isPlaying:!1,dataSetCount:0}),computed:{innerStyle(){var t=200*this.dataSetCount+1e4;return["margin-top: "+this.offsetTop+"px","opacity: "+(this.visible?1:0),"--danmaku-distance: -"+t+"px","--danmaku-duration: "+14*t+"ms"].join(";")}},watch:{visible(t){t?this.resume():this.pause()},source:{handler(t){t.length>=this.minCount&&(this.$emit("source",t),this.init())},immediate:!0}},$_danmakuManager:null,destroyed(){this.destroy()},methods:{resolveSource:t=>Promise.resolve().then(()=>"function"==typeof t?t():t||[]),init(){this.initialized||this.initializing||(this.initializing=!0,this.resolveSource(this.source).then(t=>{if(t.length<this.minCount)this.initializing=!1;else{var e=new u.a({onUpdate:this.updateBullets,onPlayChange:this.onPlayChange,onBulletView:this.onBulletView}),i=Object(l.a)(t);e.init({dataSet:i,viewWidth:this.getViewWidth()}),this.$_danmakuManager=e,this.initialized=!0,this.initializing=!1,this.dataSetCount=i.length,this.$emit("init",{dataSet:i});var{goodsId:n}=this.opt;Object(o.a)().log({et:"custom",ei:"goods_danmaku_info",en:"商品弹幕信息",pt:"g",pi:this.opt.goodsId,params:Object(a.a)({},d(i),{goodsId:this.opt.goodsId})})}}).then(()=>{this.autoPlay&&this.play()}).catch(t=>{this.initializing=!1}))},play(){var t;null==(t=this.$_danmakuManager)||t.play()},pause(){var t;null==(t=this.$_danmakuManager)||t.pause()},stop(){var t;null==(t=this.$_danmakuManager)||t.stop()},resume(){var t;null==(t=this.$_danmakuManager)||t.resume()},refresh(){var t;null==(t=this.$_danmakuManager)||t.refresh({viewWidth:this.getViewWidth()})},destroy(){var t;null==(t=this.$_danmakuManager)||t.destroy(),this.$_danmakuManager=null},getViewWidth(){for(var t,e,i=null==(t=this.$refs.danmaku)?void 0:t.$el;i;){var a;if(null!=(a=i)&&a.clientWidth)break;i=i.parentNode}return(null==(e=i)?void 0:e.clientWidth)||Object(n.b)().windowWidth},updateBullet(t){var e;void 0===t&&(t={}),null==(e=this.$_danmakuManager)||e.updateBullet(t.bullet,t.key)},updateBullets(t){this.bullets.splice(0,this.bullets.length,...t)},onPlayChange(t){this.isPlaying=t,this.$emit("play-change",t)},onBulletView(t){var{data:e}=t,{type:i,extra:a={}}=e,{goodsId:n,isVideoCurrent:s,isFullscreen:u}=this.opt,l=!!a.emotion;this.$_hasDanmakuFirstViewed||(Object(o.a)().log({et:"view",ei:"goods_danmaku_view",en:"商品弹幕曝光",pt:"g",pi:n,params:{goodsId:n,type:i,container:s?"video":"img",fullscreen:Number(u),has_emotion:Number(l)}}),Object(o.a)().log({et:"view",ei:"goods_danmaku_first_view",en:"第一条弹幕曝光",pt:"g",pi:n,params:{goodsId:n,type:i,container:s?"video":"img",fullscreen:Number(u)}}),this.$_hasDanmakuFirstViewed=!0),l&&Object(o.a)().log({et:"view",ei:"goods_danmaku_emo_view",en:"弹幕表情-曝光",pt:"g",pi:n,params:{goodsId:n}})}},ud:!0},m=i("9ZMt");e.default=m.default.component(h)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/danmaku/index.js'});require("packages/goods-core/@y/gc/components/danmaku/index.js");$gwx63_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_23 || [];
function gz$gwx63_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c4a30c'])
Z([[6],[[7],[3,'commonTip']],[3,'text']])
Z([[7],[3,'waitToSoldCountdown']])
Z([3,'dbbaa dec50'])
Z([[7],[3,'moreDayText']])
Z([3,'_tic'])
Z([[2,'!='],[[6],[[7],[3,'timeData']],[3,'day']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_23=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_23_1()
var c9C=_n('view')
_rz(z,c9C,'class',0,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,1,e,s,gg)){o0C.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){o0C.wxVkey=2
var lAD=_n('view')
_rz(z,lAD,'class',3,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,4,e,s,gg)){aBD.wxVkey=1
}
else{aBD.wxVkey=2
var tCD=_v()
_(aBD,tCD)
if(_oz(z,6,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
}
aBD.wxXCkey=1
_(o0C,lAD)
}
o0C.wxXCkey=1
_(r,c9C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'] = [$gwx63_XC_23, './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'] = $gwx63_XC_23( './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vzr9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{vzr9:function(t,o,e){e.r(o);var n=e("B9LC"),a=e("9ZMt"),r=e("q29p"),s=e.n(r),i=e("YeA1"),u={name:"GoodsBottomBar",props:{serverStatus:Object,waitToSold:Object,commonTip:{type:Object,default:()=>({})}},data:()=>({timeData:{}}),computed:{countdown(){var{serverStatus:t={},waitToSold:o}=this,{serverDeltaTime:e=0}=t;return null!=o&&o.startSoldTime?{desc:"距离开售仅剩",end:+o.startSoldTime-e}:null},waitToSoldCountdown(){var t=this.countdown;return t&&this.runCountDown(t),t},moreDayText(){var t,o=null==(t=this.waitToSold)?void 0:t.startSoldTime;return o&&!!this.waitToSoldCountdown&&this.waitToSoldCountdown.end-this.serverStatus.clientTimestamp>864e5?"商品将在 "+s()(o,"YYYY-MM-DD HH:mm:ss")+" 开售":""}},methods:{runCountDown(t){var{end:o}=t,e=o-Date.now();e<=0||isNaN(e)||(this.countDown=new n.a(e,{onChange:(t,e)=>{if(o-Date.now()<=0)return this.countDown&&this.countDown.stop&&this.countDown.stop(),this.reload();this.timeData=e||{}}}))},reload(){a.default.$native.startPullDownRefresh()},onNavigate(){var{pageName:t,query:o}=this.commonTip||{};t&&Object(i.a)().dmc.navigate(t,o)}},detached(){this.countDown&&this.countDown.stop&&this.countDown.stop()},ud:!0};o.default=a.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js");$gwx63_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_24 || [];
function gz$gwx63_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'risk']],[3,'match']])
Z([3,'#fbe6e9'])
Z([3,'_tic'])
Z([3,'#666'])
Z([1,true])
Z([[6],[[7],[3,'risk']],[3,'note']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_24=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_24_1()
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
var oFD=_mz(z,'a',['background',1,'bind:_init',1,'color',2,'mode',3,'text',4],[],e,s,gg)
_(bED,oFD)
}
bED.wxXCkey=1
bED.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'] = [$gwx63_XC_24, './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'] = $gwx63_XC_24( './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("5+Nc",Object.assign({},require("~/v.js").modules,{"5+Nc":function(r,e,t){t.r(e);var s={name:"GoodsBottomRisk",props:{risk:Object},ud:!0},o=t("9ZMt");e.default=o.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js");$gwx63_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_25 || [];
function gz$gwx63_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[6],[[7],[3,'opt']],[3,'salableStores']],[3,'length']],[1,0]])
Z([3,'c12c38'])
Z([3,'_p'])
Z([3,'dbbaa c75e2d'])
Z([[8],'tap',[[8],'en',[1,'showPop']]])
Z([3,'_tic'])
Z([3,'arrow'])
Z(z[5])
Z(z[2])
Z([3,'common-popup'])
Z([[8],'close',[[8],'en',[1,'hidePop']]])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z([1,false])
Z(z[5])
Z(z[2])
Z([3,'c80507'])
Z([[8],'tap',[[8],'en',[1,'hidePop']]])
Z([3,'cross'])
Z([3,'22'])
Z([3,'item'])
Z([[6],[[7],[3,'opt']],[3,'salableStores']])
Z([3,'id'])
Z(z[2])
Z([3,'c004ba'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpSalesStore']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z(z[5])
Z([3,'c11235'])
Z([3,'location-o'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_25=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_25_1()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',1,e,s,gg)
var cJD=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var hKD=_mz(z,'b',['bind:_init',5,'name',1],[],e,s,gg)
_(cJD,hKD)
_(fID,cJD)
var oLD=_mz(z,'a',['bind:_init',7,'bind:close',1,'customClass',2,'data-t',3,'position',4,'round',5,'show',6,'showButton',7],[],e,s,gg)
var cMD=_mz(z,'b',['bind:_init',15,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(oLD,cMD)
var oND=_v()
_(oLD,oND)
var lOD=function(tQD,aPD,eRD,gg){
var oTD=_mz(z,'view',['bind:tap',24,'class',1,'data-t',2],[],tQD,aPD,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,27,tQD,aPD,gg)){xUD.wxVkey=1
var oVD=_mz(z,'b',['bind:_init',28,'class',1,'name',2],[],tQD,aPD,gg)
_(xUD,oVD)
}
xUD.wxXCkey=1
xUD.wxXCkey=3
_(eRD,oTD)
return eRD
}
oND.wxXCkey=4
_2z(z,22,lOD,e,s,gg,oND,'item','index','id')
_(fID,oLD)
_(oHD,fID)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'] = [$gwx63_XC_25, './packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'] = $gwx63_XC_25( './packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("npSf",Object.assign({},require("~/v.js").modules,{npSf:function(e,t,o){o.r(t);var s=o("Fcif"),a=o("YeA1"),r={name:"MultiStoreBlock",props:{opt:{type:Object,default:()=>({})}},data:()=>({show:!1,text:"该门店商品已售罄，你可以去其他门店购买"}),methods:{showPop(){this.show=!0},hidePop(){this.show=!1},jumpSalesStore(e){var{query:t}=e;Object(a.a)().dmc.redirectTo("GoodsDetail",Object(s.a)({},t,{alias:this.opt.alias}))}},ud:!0},i=o("9ZMt");t.default=i.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js");$gwx63_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_26 || [];
function gz$gwx63_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'layoutConfig']])
Z([3,'_tic'])
Z([3,'item'])
Z([[7],[3,'recommendGoods']])
Z([3,'alias'])
Z(z[0])
Z(z[1])
Z([[7],[3,'item']])
Z(z[1])
Z([3,'_p'])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'c5ffeb'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_26=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_26_1()
var cXD=_mz(z,'b',['_opt',0,'bind:_init',1],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'c',['_opt',5,'bind:_init',1],[],o2D,c1D,gg)
var e6D=_mz(z,'a',['_opt',7,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],o2D,c1D,gg)
_(t5D,e6D)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=4
_2z(z,3,oZD,e,s,gg,hYD,'item','index','alias')
_(r,cXD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'] = [$gwx63_XC_26, './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'] = $gwx63_XC_26( './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+nHg",Object.assign({},require("~/v.js").modules,{"+nHg":function(e,a,o){o.r(a);var t=o("YeA1"),r=o("ONqW"),n={name:"RowRecommendGoods",props:{showContent:{type:Boolean,default:!0},recommendGoods:{type:Array,default:()=>[]}},data:()=>({layoutConfig:{type:"swipe ",itemWidth:160,layoutMargin:12,itemMargin:24}}),methods:{handleItemClick(e){var{alias:a,loggerParams:{alg:o,banner_id:n}}=e;Object(r.a)().log({et:"click",ei:"open_goods",en:"打开商品详情",params:e.loggerParams}),Object(t.a)().dmc.navigate("GoodsDetail",{alias:a,alg:o,banner_id:n})}},ud:!0},i=o("9ZMt");a.default=i.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js");$gwx63_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_27 || [];
function gz$gwx63_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([a,[3,'c13eed '],[[2,'?:'],[[7],[3,'showContent']],[1,'c9d176'],[1,'']]])
Z([[7],[3,'layoutStyle']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasRecommendGoods']]],[[7],[3,'hasFetchData']]])
Z([[7],[3,'hasRecommendGoods']])
Z([3,'_p'])
Z([a,[1,'c740fa'],[3,' '],[[2,'?:'],[[7],[3,'isSoldPending']],[1,'c088dd'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'toggleContent']]])
Z(z[4])
Z([3,'_tic'])
Z([a,[3,'c205dd '],[[2,'?:'],[[7],[3,'showContent']],[1,'c8c552'],[1,'']]])
Z([3,'arrow'])
Z(z[9])
Z([[7],[3,'recommendGoods']])
Z([[7],[3,'showContent']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_27=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_27_1()
var o8D=_v()
_(r,o8D)
if(_oz(z,0,e,s,gg)){o8D.wxVkey=1
var x9D=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,3,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,4,e,s,gg)){fAE.wxVkey=1
var cBE=_mz(z,'view',['bind:tap',5,'class',1,'data-t',2],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,8,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'a',['bind:_init',9,'class',1,'name',2],[],e,s,gg)
_(hCE,oDE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
_(fAE,cBE)
}
var cEE=_mz(z,'b',['bind:_init',12,'recommendGoods',1,'showContent',2],[],e,s,gg)
_(x9D,cEE)
o0D.wxXCkey=1
fAE.wxXCkey=1
fAE.wxXCkey=3
_(o8D,x9D)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'] = [$gwx63_XC_27, './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'] = $gwx63_XC_27( './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("fslR",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{fslR:function(e,t,o){o.r(t);var s=o("2xJD"),n=o("YehF"),a=o("KDJo"),d=o("US/N"),i=o("OK7I"),h=o.n(i),r=o("ONqW"),c=o("bR0K"),m=["goods_recommend","goods_recommend_goods"],g={none:0,pending:1},l={name:"SoldOutRecommendBlock",props:{recommendBottom:{type:String,default:"0px"},opt:{type:Object,default:()=>({})}},data:()=>({showContent:!1,recommendGoods:[],hasFetchData:!1}),computed:{layoutStyle(){return"bottom: "+this.recommendBottom},hasRecommendGoods(){return this.recommendGoods.length>0},noticeText(){var{showSoldOutButtonType:e=g.none}=this.opt;return["商品已抢完，暂时缺货","已抢空，但还有人未付款，待会儿来看看"][e]},isSoldPending(){return+this.opt.showSoldOutButtonType===g.pending}},watch:{"opt.show":{handler(e){e&&this.checkShopConfig()},immediate:!0}},created(){this.checkShopConfig()},methods:{toggleContent(){this.hasRecommendGoods&&(this.showContent=!this.showContent)},getChannel(){return Object(s.a)(this.shopMetaInfo)?"edu":Object(n.a)(this.shopMetaInfo)?"retail":Object(a.a)(this.shopMetaInfo)?"chain":"wsc"},getScene(){return this.getChannel()+"_goods_detail"},checkShopConfig(){Object(d.default)({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:m})}}).then(e=>{var t=Object.values(e);t.length&&t.every(e=>"1"===e)?this.getRecommendGoods():this.hasFetchData=!0})},getRecommendGoods(){this.loading=!0;var{multistoreId:e,kdtId:t,goodsId:o,alias:s}=this.opt;return Object(d.default)({path:"/wscgoods/postRecommendGoods.json",headers:{"content-type":"application/json"},data:{bizName:"goods_detail_lack",goodsIds:[o],alias:s,kdtId:t,storeId:e,itemSize:20,scene:this.getScene(),channel:this.getChannel()},errorMsg:"获取推荐商品错误",method:"POST",withCredentials:!0}).then(e=>{var t=Object(c.a)(e),o=[];t.forEach((e,t)=>{var s=Object(r.a)().getPageSpm()+"~recService.1~"+(t+1)+"~"+h()(8),{algs:n}=e,a={alg:n,banner_id:s,g_kdt_id:e.kdtId,item_id:e.id,item_type:e.item_type||"goods",recommend_name:"缺货推荐商品"};o.push(a),e.loggerParams=a}),Object(r.a)().log({et:"view",ei:"view",en:"商品曝光",params:{view_objs:o}}),this.recommendGoods=[...t],this.showContent=t.length>0,this.hasFetchData=!0})}},ud:!0},p=o("9ZMt");t.default=p.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js");$gwx63_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_28 || [];
function gz$gwx63_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'showBottomCountdown']]])
Z([3,'_p'])
Z([3,'c4d817'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z([3,'_tic'])
Z(z[1])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([[7],[3,'countDown']])
Z([1,true])
Z(z[1])
Z([3,'bbb55'])
Z([[8],'tap',[[9],[[8],'en',[1,'close']],[[8],'et',[1,'stop']]]])
Z(z[4])
Z([3,'#999'])
Z([3,'display: block;font-size: 16px'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_28=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_28_1()
var lGE=_v()
_(r,lGE)
if(_oz(z,0,e,s,gg)){lGE.wxVkey=1
var aHE=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var tIE=_mz(z,'b',['bind:_init',4,'bind:change',1,'data-t',2,'time',3,'useSlot',4],[],e,s,gg)
_(aHE,tIE)
var eJE=_mz(z,'view',['catch:tap',9,'class',1,'data-t',2],[],e,s,gg)
var bKE=_mz(z,'a',['bind:_init',12,'color',1,'customStyle',2,'name',3],[],e,s,gg)
_(eJE,bKE)
_(aHE,eJE)
_(lGE,aHE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'] = [$gwx63_XC_28, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'] = $gwx63_XC_28( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("9tKQ",Object.assign({},require("~/v.js").modules,{"9tKQ":function(t,e,i){i.r(e);var o={name:"Countdown",props:{buttonUmpTimelimitModel:{type:Object,default:()=>({})},isGroupOn:Boolean,countDownIcon:String},data:()=>({show:!0,timeData:{}}),computed:{activityName(){var{key:t,umpTitle:e="营销"}=this.buttonUmpTimelimitModel||{};return["bale","secondHalfDiscount"].includes(t)?e:e+"活动"},isCoupon(){var{key:t}=this.buttonUmpTimelimitModel||{};return"coupon"===t},countDown(){var{leftTime:t}=this.buttonUmpTimelimitModel;return t-Date.now()},showBottomCountdown(){if(!this.buttonUmpTimelimitModel||!this.buttonUmpTimelimitModel.key)return!1;if(this.isGroupOn)return!1;var{leftTime:t}=this.buttonUmpTimelimitModel;return t>Date.now()},countDownText(){var{days:t=0,hours:e,minutes:i,seconds:o}=this.timeData;return 24*+t+e+":"+(i<10?"0"+i:i)+":"+(o<10?"0"+o:o)}},methods:{handleClick(){this.$emit("click")},close(){this.show=!1},onChange(t){this.timeData=t}},ud:!0},n=i("9ZMt");e.default=n.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js");$gwx63_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_29 || [];
function gz$gwx63_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'goods-buttom-groupon-container'])
Z([[8],'tap',[[8],'en',[1,'openDialog']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'drainageInfo']],[3,'isPromotionEffect']]],[[6],[[7],[3,'drainageInfo']],[3,'isDrainage']]])
Z([3,'_tic'])
Z([1,true])
Z([3,'a84f1'])
Z(z[5])
Z([3,'b0ef8'])
Z([3,'领取优惠'])
Z([3,'c371d3'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'closeStorage']]],[[6],[[7],[3,'drainageInfo']],[3,'isPromotionEffect']]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[5])
Z(z[8])
Z(z[10])
Z(z[4])
Z(z[0])
Z(z[8])
Z([[8],'tap',[[8],'en',[1,'setCloseStorage']]])
Z([3,'cross'])
Z([3,'18'])
Z([3,'right-icon'])
Z(z[4])
Z([1,300])
Z([3,'bottom'])
Z(z[5])
Z([[7],[3,'showPop']])
Z(z[29])
Z(z[4])
Z(z[0])
Z([3,'c5174a'])
Z([[8],'tap',[[8],'en',[1,'closePop']]])
Z(z[22])
Z([3,'22'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_29=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_29_1()
var xME=_n('view')
var oNE=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,3,e,s,gg)){fOE.wxVkey=1
var hQE=_mz(z,'a',['bind:_init',4,'center',1,'customClass',2,'isLink',3,'rightIconClass',4,'value',5,'valueClass',6],[],e,s,gg)
_(fOE,hQE)
}
var cPE=_v()
_(oNE,cPE)
if(_oz(z,11,e,s,gg)){cPE.wxVkey=1
var oRE=_mz(z,'a',['bind:_init',12,'center',1,'customClass',2,'rightIcon',3,'rightIconClass',4,'valueClass',5],[],e,s,gg)
var cSE=_mz(z,'b',['bind:_init',18,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5,'slot',6],[],e,s,gg)
_(oRE,cSE)
_(cPE,oRE)
}
fOE.wxXCkey=1
fOE.wxXCkey=3
cPE.wxXCkey=1
cPE.wxXCkey=3
_(xME,oNE)
var oTE=_mz(z,'c',['bind:_init',25,'duration',1,'position',2,'round',3,'show',4],[],e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,30,e,s,gg)){lUE.wxVkey=1
var aVE=_mz(z,'b',['bind:_init',31,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
_(xME,oTE)
_(r,xME)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'] = [$gwx63_XC_29, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'] = $gwx63_XC_29( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("umlx",Object.assign({},require("~/v.js").modules,{umlx:function(e,t,r){r.r(t);var o=r("US/N"),i={name:"GroupBargin",props:{currentActivity:{type:Object},picture:{type:String},price:{type:String},kdtId:{type:Number}},data:()=>({avatarPlaceHolder:"https://img01.yzcdn.cn/upload_files/2023/06/20/Ftb-ExXTx6rtnG2ZGI1PtlhpAwR-.png",closeStorage:!1,showPop:!1}),computed:{drainageInfo(){var{drainageInfo:e={}}=this.currentActivity;return e},weComFriendDecrease(){var{drainageInfo:e={}}=this.currentActivity;return(e.weComFriendDecrease/100).toFixed(2)},preferentialPrice(){var e=this.price.split("起"),t=(Number(e[0])-Number(this.weComFriendDecrease)>0?Number(e[0])-Number(this.weComFriendDecrease):0).toFixed(2);return e.length>1?t+"起":t}},methods:{openDialog(){var e,{drainageInfo:t={}}=this.currentActivity,{isDrainage:r}=t,i=getCurrentPages(),s=i[i.length-1],{options:n}=s,a=s.route+"?";Object.keys(n).forEach(e=>{a+=e+"="+n[e]+"&"}),e=a.substring(0,a.length-1),r&&(this.openPop(),Object(o.default)({method:"POST",data:{channel:2,goodsPictureUrl:this.picture,backUrl:e},path:"/wscump/groupon/record_user.json"}))},setCloseStorage(){sessionStorage.setItem("close-storage",!0),this.closeStorage=!0},openPop(){this.showPop=!0},closePop(){this.showPop=!1}},ud:!0},s=r("9ZMt");t.default=s.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js");$gwx63_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_30 || [];
function gz$gwx63_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'goods-buttom-groupon-container'])
Z([[8],'tap',[[8],'en',[1,'goJoin']]])
Z([[7],[3,'showGrouponTip']])
Z([3,'_tic'])
Z([1,true])
Z([3,'e3ff7'])
Z(z[5])
Z([3,'快速凑团'])
Z([3,'d7671'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_30=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_30_1()
var eXE=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,3,e,s,gg)){bYE.wxVkey=1
var oZE=_mz(z,'a',['bind:_init',4,'center',1,'customClass',2,'isLink',3,'value',4,'valueClass',5],[],e,s,gg)
_(bYE,oZE)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'] = [$gwx63_XC_30, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'] = $gwx63_XC_30( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("F+cZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{"F+cZ":function(t,r,e){e.r(r);var i=e("YeA1"),o=e("UfCC"),n=e("AGZf"),c={name:"GoodsBottomGrouponTip",props:{currentActivity:{type:Object},kdtId:{type:Number}},data:()=>({avatarPlaceHolder:"https://img01.yzcdn.cn/public_files/7143018bfc43039e852fb01459585d7b.png"}),computed:{firstGrouponGoing(){var{ongoingGroup:t=[]}=this.currentActivity;return t.length?t[0]:{}},showGrouponTip(){var{type:t,ongoingGroup:r=[]}=this.currentActivity;return"groupOn"===t&&r.length>0}},methods:{goJoin(){var{firstGrouponGoing:t,kdtId:r}=this,{groupAlias:e=""}=t,{activityType:c=4,activityId:u}=this.currentActivity||{},a=()=>Object(i.a)().dmc.navigate("GrouponDetail",{kdt_id:r,alias:e,type:c});Object(o.a)({activityId:u,groupAlias:e}).then(()=>{a()}).catch(t=>{160706002===(null==t?void 0:t.code)?Object(n.a)("该团已满或结束，请选择其他团参与"):a()})}},ud:!0},u=e("9ZMt");r.default=u.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js");$gwx63_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_31 || [];
function gz$gwx63_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inSourcingFissionTips']])
Z([3,'c9718b'])
Z([[2,'!'],[[7],[3,'isEnoughCoupon']]])
Z([3,'_p'])
Z([3,'c80625'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'show-share-pop']],[1,true]]]]]])
Z([3,'_tic'])
Z([3,'d6ce8'])
Z([3,'arrow'])
Z([[7],[3,'showInSourcingSharePop']])
Z(z[6])
Z(z[3])
Z([3,'c7cc8b'])
Z([1,true])
Z([3,'background: transparent'])
Z([[8],'close',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'show-share-pop']],[1,false]]]]]])
Z([3,'top'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_31=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_31_1()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_n('view')
_rz(z,f3E,'class',1,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,2,e,s,gg)){c4E.wxVkey=1
var o6E=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var c7E=_mz(z,'a',['bind:_init',6,'class',1,'name',2],[],e,s,gg)
_(o6E,c7E)
_(c4E,o6E)
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,9,e,s,gg)){h5E.wxVkey=1
var o8E=_mz(z,'b',['bind:_init',10,'bind:close',1,'class',2,'closeable',3,'customStyle',4,'data-t',5,'position',6],[],e,s,gg)
_(h5E,o8E)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
h5E.wxXCkey=1
h5E.wxXCkey=3
_(o2E,f3E)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'] = [$gwx63_XC_31, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'] = $gwx63_XC_31( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("TMW2",Object.assign({},require("~/v.js").modules,{TMW2:function(n,i,o){o.r(i);var r=o("+66q"),u={name:"InSourcingFissionCoupon",props:{currentActivity:{type:Object},fissionSku:{type:Object},showInSourcingSharePop:{type:Boolean}},computed:{needCoupon(){if(this.isInSourcingFission){return(()=>{var n,i=this.fissionSku;if(0===(null==i||null==(n=i.list)?void 0:n.length))return i.spuPrice.needInSourcingCouponNum||0;var o=i.list.filter(n=>!n.notJoinActivity&&n.stockNum>0).sort((n,i)=>n.needInSourcingCouponNum-i.needInSourcingCouponNum)[0];return o&&o.needInSourcingCouponNum||0})()}},isEnoughCoupon(){if(this.isInSourcingFission){var{currentActivity:n}=this,{havingInSourcingCouponNum:i}=n;return i>=this.needCoupon}},isInSourcingFission(){var{currentActivity:n}=this;if(!1==!!n||n.type!==r.a.INSOURCING_FISSION)return!1;var{isStart:i,isEnd:o}=n;return!(!i||o)},inSourcingFissionTips(){if(this.isInSourcingFission){var{currentActivity:{havingInSourcingCouponNum:n,hasBuyThreshold:i}}=this;return this.isEnoughCoupon?i?"你有 "+n+" 张内购券，可直接使用内购价购买":"无需内购券，可直接内购价购买":"需使用 "+this.needCoupon+" 张内购券，剩余内购券 "+n+" 张"}},firstGrouponGoing(){var{ongoingGroup:n=[]}=this.currentActivity;return n.length?n[0]:{}}},methods:{},ud:!0},t=o("9ZMt");i.default=t.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js");$gwx63_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_32 || [];
function gz$gwx63_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_32=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_32_1()
var a0E=_v()
_(r,a0E)
if(_oz(z,0,e,s,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'] = [$gwx63_XC_32, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'] = $gwx63_XC_32( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Uwpd",Object.assign({},require("~/v.js").modules,{Uwpd:function(t,e,r){r.r(e);var s=r("+66q"),i={name:"LimitedSeckillPop",props:{currentActivity:Object},data:()=>({showPop:!0}),computed:{stockNum(){var{spuStock:t={}}=this.currentActivity||{};return t.stockNum},show(){var{type:t}=this.currentActivity||{};return t===s.a.LIMITED_SECKILL&&this.stockNum&&this.showPop}},created(){setTimeout(()=>{this.showPop=!1},5e3)},ud:!0},o=r("9ZMt");e.default=o.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js");$gwx63_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_33 || [];
function gz$gwx63_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'time']])
Z([3,'c6a213'])
Z([3,'_tic'])
Z([3,'baec6'])
Z([[7],[3,'popIcon']])
Z([[2,'<='],[[7],[3,'time']],[1,86400000]])
Z(z[2])
Z([3,'d5f7f'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_33=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_33_1()
var eBF=_v()
_(r,eBF)
if(_oz(z,0,e,s,gg)){eBF.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',1,e,s,gg)
var xEF=_mz(z,'b',['bind:_init',2,'class',1,'name',2],[],e,s,gg)
_(bCF,xEF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,5,e,s,gg)){oDF.wxVkey=1
var oFF=_mz(z,'a',['bind:_init',6,'class',1,'time',2],[],e,s,gg)
_(oDF,oFF)
}
else{oDF.wxVkey=2
}
oDF.wxXCkey=1
oDF.wxXCkey=3
_(eBF,bCF)
}
eBF.wxXCkey=1
eBF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'] = [$gwx63_XC_33, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'] = $gwx63_XC_33( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7hJv",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"7hJv":function(o,e,t){t.r(e);var n=t("T6h7"),u=t.n(n),r={name:"NewCustomerCouponPop",props:{buyButtonPop:Object,newCustomerCouponPopIcon:String},computed:{time(){var{validStartTime:o,validEndTime:e}=this.buyButtonPop,t=+new Date;return e>t&&t>o?u()(e,t):0},popIcon(){return this.newCustomerCouponPopIcon?this.newCustomerCouponPopIcon:"https://img01.yzcdn.cn/upload_files/2021/08/23/FgOqlu92sQFXNbv06Uu8gKnuizos.png"}},ud:!0},s=t("9ZMt");e.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js");$gwx63_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_34 || [];
function gz$gwx63_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_34=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_34_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'] = [$gwx63_XC_34, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'] = $gwx63_XC_34( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cBl9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{cBl9:function(t,e,i){i.r(e);var s=i("AGZf"),a=i("UfCC"),r={name:"ShareEncourage",props:{query:{type:Object},seActivity:{type:Object},kdtId:{type:Number}},data:()=>({isRequested:!1}),watch:{query(){this.handle()},seActivity:{immediate:!0,handler(){this.handle()}}},methods:{handle(){if(!this.isRequested){var t=this.query&&this.query.shareTag,e=this.seActivity&&this.seActivity.activityAlias;t&&e&&(this.isRequested=!0,Object(a.b)({kdtId:this.kdtId,shareTag:this.query.shareTag,activityAlias:this.seActivity.activityAlias,activityId:this.seActivity.activityId}).then(t=>{t&&t.alias&&Object(s.a)("已帮好友获得奖励，分享即得好礼！")}))}}},ud:!0},c=i("9ZMt");e.default=c.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js");$gwx63_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_35 || [];
function gz$gwx63_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c61589'])
Z([3,'_tic'])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[6],[[7],[3,'opt']],[3,'query']])
Z([[7],[3,'seActivity']])
Z(z[1])
Z([3,'_p'])
Z([[7],[3,'currentActivity']])
Z([[8],'showSharePop',[[8],'en',[1,'handleShowInSourcingSharePop']]])
Z([[6],[[7],[3,'opt']],[3,'fissionSku']])
Z([[7],[3,'showInSourcingSharePop']])
Z([[7],[3,'showNewCustomerCouponTip']])
Z(z[1])
Z([[7],[3,'buyButtonPop']])
Z([[7],[3,'newCustomerCouponPopIcon']])
Z([[7],[3,'showGroupBargin']])
Z(z[1])
Z(z[7])
Z(z[2])
Z([[7],[3,'goodsPicture']])
Z([[7],[3,'goodsPrice']])
Z([[7],[3,'showGrouponTip']])
Z(z[1])
Z(z[7])
Z(z[2])
Z([[2,'!'],[[6],[[7],[3,'opt']],[3,'isGroupOn']]])
Z(z[1])
Z(z[6])
Z([[6],[[7],[3,'opt']],[3,'buttonUmpTimelimitModel']])
Z([[7],[3,'countDownIcon']])
Z([[8],'tap',[[8],'en',[1,'handleCountdownClick']]])
Z([[6],[[7],[3,'opt']],[3,'isGroupOn']])
Z(z[1])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_35=true;
var x=['./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_35_1()
var hIF=_n('view')
_rz(z,hIF,'class',0,e,s,gg)
var cKF=_mz(z,'d',['bind:_init',1,'kdtId',1,'query',2,'seActivity',3],[],e,s,gg)
_(hIF,cKF)
var oLF=_mz(z,'c',['bind:_init',5,'bind:show-share-pop',1,'currentActivity',2,'data-t',3,'fissionSku',4,'showInSourcingSharePop',5],[],e,s,gg)
_(hIF,oLF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,11,e,s,gg)){oJF.wxVkey=1
var lMF=_mz(z,'f',['bind:_init',12,'buyButtonPop',1,'newCustomerCouponPopIcon',2],[],e,s,gg)
_(oJF,lMF)
}
else if(_oz(z,15,e,s,gg)){oJF.wxVkey=2
var aNF=_mz(z,'g',['bind:_init',16,'currentActivity',1,'kdtId',2,'picture',3,'price',4],[],e,s,gg)
_(oJF,aNF)
}
else if(_oz(z,21,e,s,gg)){oJF.wxVkey=3
var tOF=_mz(z,'b',['bind:_init',22,'currentActivity',1,'kdtId',2],[],e,s,gg)
_(oJF,tOF)
}
else if(_oz(z,25,e,s,gg)){oJF.wxVkey=4
var ePF=_mz(z,'a',['bind:_init',26,'bind:tap',1,'buttonUmpTimelimitModel',2,'countDownIcon',3,'data-t',4,'isGroupOn',5],[],e,s,gg)
_(oJF,ePF)
}
else{oJF.wxVkey=5
var bQF=_mz(z,'e',['bind:_init',32,'currentActivity',1],[],e,s,gg)
_(oJF,bQF)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
oJF.wxXCkey=3
oJF.wxXCkey=3
oJF.wxXCkey=3
oJF.wxXCkey=3
_(r,hIF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'] = [$gwx63_XC_35, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'] = $gwx63_XC_35( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js";define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HlfJ",Object.assign({},require("~/v.js").modules,{HlfJ:function(o,t,r){r.r(t);r("US/N");var e=setTimeout(()=>{},3e3),i={name:"UmpTipsBlock",props:{opt:Object,goodsBaseInfo:Object,goodsPriceInfo:Object,hideGroupBargin:Boolean,newCustomerCouponPopIcon:String,countDownIcon:String,userInfo:Object},data:()=>({avatarPlaceHolder:"https://img01.yzcdn.cn/public_files/7143018bfc43039e852fb01459585d7b.png",showNewCustomerCouponTip:!1,showInSourcingSharePop:!1}),computed:{currentActivity(){return this.opt.currentActivity},goodsPicture(){return this.goodsBaseInfo.picture},goodsCouponPrice(){var{tags:o=[]}=this.goodsPriceInfo,t=o.find(o=>"coupon"===o.umpType);return null==t?void 0:t.text},goodsPrice(){var{maxPrice:o,minPrice:t}=this.goodsPriceInfo,r=this.goodsCouponPrice?this.goodsCouponPrice:(t/100).toFixed(2);return o!==t?r+"起":""+r},firstGrouponGoing(){var{ongoingGroup:o=[]}=this.currentActivity;return o.length?o[0]:{}},seActivity(){return this.opt.seActivity},buyButtonPop(){return this.opt.buyButtonPop},showGrouponTip(){var{type:o,ongoingGroup:t=[]}=this.currentActivity;return"groupOn"===o&&t.length>0&&0!==this.opt.stockNum},isProductLaunch:()=>!0,showGroupBargin(){var{hasUnionId:o,mobile:t}=this.userInfo||{};if(!this.isProductLaunch||!o||!t)return!1;if(this.hideGroupBargin)return!1;var{type:r,groupType:e}=this.currentActivity;return"groupOn"===r&&2===e},showSharePop(){return this.opt.showSharePop}},watch:{buyButtonPop(o){var{valueCopywriting:t}=o;clearTimeout(e),t&&(this.showNewCustomerCouponTip=!0),e=setTimeout(()=>{this.showNewCustomerCouponTip=!1},3e3)},showSharePop(o){this.handleShowInSourcingSharePop(o)}},destroyed(){clearTimeout(e)},methods:{handleCountdownClick(){this.$emit("ump-countdown-click")},handleShowInSourcingSharePop(o){this.showInSourcingSharePop=o}},ud:!0},n=r("9ZMt");t.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js'});require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js");$gwx63_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_36 || [];
function gz$gwx63_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_36=true;
var x=['./packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'] = [$gwx63_XC_36, './packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'] = $gwx63_XC_36( './packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/goods-detail/faq/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/goods-detail/faq/index.js";define("packages/goods-core/@y/gc/components/goods-detail/faq/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("i4MZ",Object.assign({},require("~/v.js").modules,{i4MZ:function(e,r,t){t.r(r);var a={name:"faq",props:{faq:Object},ud:!0},u=t("9ZMt");r.default=u.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/goods-detail/faq/index.js'});require("packages/goods-core/@y/gc/components/goods-detail/faq/index.js");$gwx63_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_37 || [];
function gz$gwx63_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_37=true;
var x=['./packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'] = [$gwx63_XC_37, './packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'] = $gwx63_XC_37( './packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js";define("packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("frDh",Object.assign({},require("~/v.js").modules,{frDh:function(r,e,t){t.r(e);var s={props:{haitaoDesc:Object},ud:!0},u=t("9ZMt");e.default=u.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js'});require("packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js");$gwx63_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_38 || [];
function gz$gwx63_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'d5d3d'])
Z([[8],'tap',[[8],'en',[1,'toggle']]])
Z([3,'_tic'])
Z([[7],[3,'vanIconClass']])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_38=true;
var x=['./packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_38_1()
var fUF=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var cVF=_mz(z,'a',['bind:_init',3,'customClass',1,'name',2],[],e,s,gg)
_(fUF,cVF)
_(r,fUF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'] = [$gwx63_XC_38, './packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'] = $gwx63_XC_38( './packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/goods-detail/price-intro/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js";define("packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("2cbo",Object.assign({},require("~/v.js").modules,{"2cbo":function(o,t,s){s.r(t);var r={props:{shopName:String,goodsPriceIntro:Object},data:()=>({show:!1}),computed:{vanIconClass(){var o=["icon"];return this.show&&o.push("-rotate"),o.join("")}},methods:{toggle(){this.show=!this.show}},ud:!0},e=s("9ZMt");t.default=e.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js'});require("packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js");$gwx63_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_39 || [];
function gz$gwx63_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_39=true;
var x=['./packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'] = [$gwx63_XC_39, './packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'] = $gwx63_XC_39( './packages/goods-core/@y/gc/components/group-block/date-item/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/group-block/date-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/group-block/date-item/index.js";define("packages/goods-core/@y/gc/components/group-block/date-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("esF+",Object.assign({},require("~/v.js").modules,{"esF+":function(e,r,t){t.r(r);var s={props:{item:Object},ud:!0},u=t("9ZMt");r.default=u.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/group-block/date-item/index.js'});require("packages/goods-core/@y/gc/components/group-block/date-item/index.js");$gwx63_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_40 || [];
function gz$gwx63_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'priceBarList']])
Z([3,'_tic'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'isEnable']],[[6],[[7],[3,'item']],[3,'price']]])
Z(z[3])
Z([3,'c6fc04'])
Z([[7],[3,'item']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_40=true;
var x=['./packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_40_1()
var cYF=_v()
_(r,cYF)
var oZF=function(a2F,l1F,t3F,gg){
var b5F=_v()
_(t3F,b5F)
if(_oz(z,4,a2F,l1F,gg)){b5F.wxVkey=1
var o6F=_mz(z,'a',['bind:_init',5,'class',1,'item',2],[],a2F,l1F,gg)
_(b5F,o6F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
return t3F
}
cYF.wxXCkey=4
_2z(z,2,oZF,e,s,gg,cYF,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'] = [$gwx63_XC_40, './packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'] = $gwx63_XC_40( './packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js";define("packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("250J",Object.assign({},require("~/v.js").modules,{"250J":function(r,e,t){t.r(e);var s={props:{priceBarList:Array},ud:!0},u=t("9ZMt");e.default=u.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js'});require("packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js");$gwx63_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_41 || [];
function gz$gwx63_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCategoryBar']])
Z([3,'a5896'])
Z([[7],[3,'themeVars']])
Z(z[0])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[8],'tap',[[8],'en',[1,'handleShowPopupCategory']]])
Z([1,true])
Z(z[0])
Z(z[4])
Z(z[5])
Z([3,'c4ef3'])
Z(z[6])
Z([3,'c341e4'])
Z([[8],'close',[[8],'en',[1,'handleHidePopupCategory']]])
Z([3,'bottom'])
Z(z[8])
Z(z[8])
Z([[7],[3,'showPopupCategory']])
Z(z[5])
Z([3,'ca138'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[4])
Z(z[5])
Z([3,'b402e'])
Z([[8],'tap',[[8],'en',[1,'handleHidePopupCategory']]])
Z(z[8])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_41=true;
var x=['./packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_41_1()
var o8F=_v()
_(r,o8F)
if(_oz(z,0,e,s,gg)){o8F.wxVkey=1
var f9F=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,3,e,s,gg)){c0F.wxVkey=1
var oBG=_mz(z,'a',['bind:_init',4,'bind:tap',1,'border',2,'data-t',3,'isLink',4],[],e,s,gg)
_(c0F,oBG)
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,9,e,s,gg)){hAG.wxVkey=1
var cCG=_mz(z,'c',['bind:_init',10,'bind:close',1,'class',2,'closeable',3,'customClass',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var oDG=_mz(z,'view',['catch:tap',20,'class',1,'data-t',2],[],e,s,gg)
var lEG=_mz(z,'b',['bind:_init',23,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(oDG,lEG)
_(cCG,oDG)
_(hAG,cCG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
hAG.wxXCkey=1
hAG.wxXCkey=3
_(o8F,f9F)
}
o8F.wxXCkey=1
o8F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'] = [$gwx63_XC_41, './packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'] = $gwx63_XC_41( './packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/group-block/service-category-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/group-block/service-category-block/index.js";define("packages/goods-core/@y/gc/components/group-block/service-category-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("eHcp",Object.assign({},require("~/v.js").modules,{eHcp:function(e,t,o){o.r(t);var r=o("Fcif"),a=o("zMoS"),i={props:{opt:Object},data:()=>({showPopupCategory:!1}),computed:{showCategoryBar(){var e,t,{showCategoryParam:o}=null==(e=this.opt)?void 0:e.shopConfig;return!!(!(null!=(t=this.opt)&&t.goodsBaseInfo.isOutlink)&&+o&&this.categoryBarTitle)},itemCatePropDetailModel(){var e;return Object(a.a)(null==(e=this.opt)?void 0:e.goodsBaseInfo,"itemCatePropDetailModel",{})},categoryBarTitle(){var e=this.itemCatePropDetailModel.propNameList||[];return 0===e.length?"":e.slice(0,2).join("; ")},categoryBarValue(){return(this.itemCatePropDetailModel.propertiesDetailModels||[]).map(e=>{var t=(e.valNames||[]).join("，");return Object(r.a)({},e,{valNamesStr:t})})},themeVars(){var e;return(null==(e=this.opt)?void 0:e.themeVars)||""}},created(){},methods:{handleShowPopupCategory(){this.showPopupCategory=!0},handleHidePopupCategory(){this.showPopupCategory=!1}},ud:!0},s=o("9ZMt");t.default=s.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/group-block/service-category-block/index.js'});require("packages/goods-core/@y/gc/components/group-block/service-category-block/index.js");$gwx63_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_42 || [];
function gz$gwx63_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isFullscreen']])
Z([3,'c9acab'])
Z([a,[3,'top:'],[[2,'+'],[[6],[[7],[3,'navRect']],[3,'top']],[1,'px']],[3,'; height:'],[[2,'+'],[[6],[[7],[3,'navRect']],[3,'height']],[1,'px']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'allPictures']],[3,'length']],[1,1]],[[2,'||'],[[2,'!'],[[7],[3,'isVideoCurrent']]],[[7],[3,'isVideoStopped']]]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'c07691 c11d31'])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'$emit']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[1,'close-screen']]]]]])
Z([3,'cross'])
Z([3,'normal-cover'])
Z(z[3])
Z([[2,'&&'],[[6],[[7],[3,'goodsBaseInfo']],[3,'isDisplaySkuPicture']],[[7],[3,'currentSkuKey']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_42=true;
var x=['./packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_42_1()
var tGG=_n('view')
var eHG=_v()
_(tGG,eHG)
if(_oz(z,0,e,s,gg)){eHG.wxVkey=1
var bIG=_n('view')
var oJG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,3,e,s,gg)){xKG.wxVkey=1
}
var oLG=_mz(z,'a',['bind:_init',4,'catch:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(oJG,oLG)
xKG.wxXCkey=1
_(bIG,oJG)
var fMG=_n('slot')
_rz(z,fMG,'name',9,e,s,gg)
_(bIG,fMG)
_(eHG,bIG)
}
else{eHG.wxVkey=2
var cNG=_n('view')
var hOG=_v()
_(cNG,hOG)
if(_oz(z,10,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,11,e,s,gg)){oPG.wxVkey=1
}
hOG.wxXCkey=1
oPG.wxXCkey=1
_(eHG,cNG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
_(r,tGG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'] = [$gwx63_XC_42, './packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'] = $gwx63_XC_42( './packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/image-block/screen-full/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/image-block/screen-full/index.js";define("packages/goods-core/@y/gc/components/image-block/screen-full/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("njOs",Object.assign({},require("~/v.js").modules,{njOs:function(e,r,t){t.r(r);var n={name:"ScreenFull",props:{isFullscreen:{type:Boolean},navRect:{type:Object},allPictures:{type:Array},isVideoCurrent:{type:Boolean},isVideoStopped:{type:Boolean},current:{type:Number},goodsBaseInfo:{type:Object},currentSkuKey:{type:String}},ud:!0},o=t("9ZMt");r.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/image-block/screen-full/index.js'});require("packages/goods-core/@y/gc/components/image-block/screen-full/index.js");$gwx63_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_43 || [];
function gz$gwx63_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'c9bc24'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'click']]]]]])
Z([[7],[3,'controlsStyle']])
Z([[7],[3,'isShowPlayToggle']])
Z([3,'_tic'])
Z(z[0])
Z(z[0])
Z([3,'eb0c7'])
Z([[9],[[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]],[[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-play']]]]]]])
Z([[2,'?:'],[[7],[3,'isPlaying']],[1,'pause'],[1,'play']])
Z([3,'c94d43'])
Z([[7],[3,'showTime']])
Z([3,'#fff'])
Z(z[5])
Z(z[0])
Z([3,'c10bf0'])
Z(z[16])
Z([[8],'change',[[8],'en',[1,'onProgressChange']]])
Z([3,'rgba(255, 255, 255, 0.2)'])
Z([1,100])
Z([1,0])
Z([1,0.001])
Z([1,true])
Z([[7],[3,'percentage']])
Z(z[12])
Z([[7],[3,'isShowToggle']])
Z(z[5])
Z(z[0])
Z(z[0])
Z([3,'c5fb11'])
Z([[9],[[8],'tMuted',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-muted']]]]]],[[8],'tFullscreen',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-fullscreen']]]]]]])
Z([[7],[3,'isFullscreen']])
Z([[7],[3,'isShowFullToggle']])
Z([[7],[3,'muted']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_43=true;
var x=['./packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_43_1()
var oRG=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,4,e,s,gg)){lSG.wxVkey=1
var tUG=_mz(z,'a',['bind:_init',5,'bind:tap',1,'catch:tap',2,'class',3,'data-t',4,'name',5],[],e,s,gg)
_(lSG,tUG)
}
var eVG=_n('view')
_rz(z,eVG,'class',11,e,s,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,12,e,s,gg)){bWG.wxVkey=1
}
var xYG=_mz(z,'b',['activeColor',13,'bind:_init',1,'bind:change',2,'class',3,'customClass',4,'data-t',5,'inactiveColor',6,'max',7,'min',8,'step',9,'useButtonSlot',10,'value',11],[],e,s,gg)
_(eVG,xYG)
var oXG=_v()
_(eVG,oXG)
if(_oz(z,25,e,s,gg)){oXG.wxVkey=1
}
bWG.wxXCkey=1
oXG.wxXCkey=1
_(oRG,eVG)
var aTG=_v()
_(oRG,aTG)
if(_oz(z,26,e,s,gg)){aTG.wxVkey=1
var oZG=_mz(z,'c',['bind:_init',27,'bind:t-fullscreen',1,'bind:t-muted',2,'class',3,'data-t',4,'fullscreen',5,'isShowFullToggle',6,'muted',7],[],e,s,gg)
_(aTG,oZG)
}
lSG.wxXCkey=1
lSG.wxXCkey=3
aTG.wxXCkey=1
aTG.wxXCkey=3
_(r,oRG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'] = [$gwx63_XC_43, './packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'] = $gwx63_XC_43( './packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/image-block/video-controls/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/image-block/video-controls/index.js";define("packages/goods-core/@y/gc/components/image-block/video-controls/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("khkT",Object.assign({},require("~/v.js").modules,{khkT:function(e,t,r){r.r(t);var o={name:"VideoControls",externalClasses:["slider-btn-class"],props:{duration:{type:Number,default:0},currentTime:{type:Number,default:0},muted:Boolean,isFullscreen:Boolean,isPlaying:Boolean,isShowPlayToggle:{type:Boolean,default:!1},isShowFullToggle:{type:Boolean,default:!0},showTime:{type:Boolean,default:!0},isShowToggle:{type:Boolean,default:!0},controlsStyle:{type:String,default:""},sliderBtnStyle:{type:String,default:""}},computed:{currentTimeText(){return this.formatTime(this.currentTime)},durationText(){return this.formatTime(this.duration)},percentage(){if(!(this.duration<=0))return Math.min(this.currentTime/this.duration*100,100)||0}},methods:{padLeft:e=>e<10?"0"+e:""+e,formatTime(e){var t=parseInt(e/60,10),r=Math.round(e%60);return this.padLeft(t)+":"+this.padLeft(r)},onProgressChange(e){this.$emit("progress-change",e)}},ud:!0},a=r("9ZMt");t.default=a.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/image-block/video-controls/index.js'});require("packages/goods-core/@y/gc/components/image-block/video-controls/index.js");$gwx63_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_44 || [];
function gz$gwx63_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c5fb11'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'c67678'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'t-muted']]]]]])
Z([[2,'?:'],[[7],[3,'muted']],[[7],[3,'volumeOff']],[[7],[3,'volumeOn']]])
Z([[7],[3,'isShowFullToggle']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'t-fullscreen']]]]]])
Z([[2,'?:'],[[7],[3,'fullscreen']],[1,'shrink'],[1,'expand-o']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_44=true;
var x=['./packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_44_1()
var c2G=_n('view')
_rz(z,c2G,'class',0,e,s,gg)
var o4G=_mz(z,'a',['bind:_init',1,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(c2G,o4G)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,6,e,s,gg)){h3G.wxVkey=1
var c5G=_mz(z,'a',['bind:_init',7,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(h3G,c5G)
}
h3G.wxXCkey=1
h3G.wxXCkey=3
_(r,c2G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'] = [$gwx63_XC_44, './packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'] = $gwx63_XC_44( './packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/image-block/video-toggle/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/image-block/video-toggle/index.js";define("packages/goods-core/@y/gc/components/image-block/video-toggle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3rmE",Object.assign({},require("~/v.js").modules,{"3rmE":function(e,l,a){a.r(l);var u=a("KEq0"),d=a.n(u),o=d()("public_files/222f5394268abf0a64569edd0da0014b.png","small"),f=d()("public_files/e597ad1bd2f659edbfeb9eadb1f5a017.png","small"),r={name:"VideoToggle",props:{muted:{type:Boolean,default:!1},fullscreen:{type:Boolean,default:!1},isShowFullToggle:{type:Boolean,default:!0}},data:()=>({volumeOn:o,volumeOff:f,imageUrls:[o,f]}),ud:!0},t=a("9ZMt");l.default=t.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/image-block/video-toggle/index.js'});require("packages/goods-core/@y/gc/components/image-block/video-toggle/index.js");$gwx63_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_45 || [];
function gz$gwx63_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_45=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_45_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'] = [$gwx63_XC_45, './packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'] = $gwx63_XC_45( './packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js";define("packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NEzm",Object.assign({},require("~/v.js").modules,{NEzm:function(o,t,e){e.r(t);var r={name:"EstimatePriceTip",props:{numPurchase:Number,estimatePrice:String,goodsSpe:Number,showBottomGoodsPromotion:Boolean},computed:{estimatePriceTipClass(){return this.showBottomGoodsPromotion?"action-tips-bottom":"action-tips-top"}},ud:!0},i=e("9ZMt");t.default=i.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js'});require("packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js");$gwx63_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_46 || [];
function gz$gwx63_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'f9b8f'])
Z([[8],'tap',[[8],'en',[1,'goPackageList']]])
Z([3,'_tic'])
Z([1,false])
Z([3,'discount-packages-container'])
Z(z[3])
Z(z[4])
Z([3,'align-right'])
Z([[7],[3,'isMultiPackage']])
Z([3,'优惠套餐'])
Z([3,'dac3c'])
Z(z[9])
Z(z[3])
Z(z[4])
Z([3,'dc06a'])
Z([3,'cell-value__class'])
Z([3,'item'])
Z([[6],[[7],[3,'packageBuy']],[3,'goodsList']])
Z([3,'id'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'planType']],[1,1]],[[6],[[7],[3,'item']],[3,'showPreference']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_46=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_46_1()
var a8G=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var t9G=_mz(z,'b',['bind:_init',3,'border',1,'class',2],[],e,s,gg)
var e0G=_mz(z,'a',['bind:_init',6,'border',1,'class',2,'isLink',3,'title',4,'titleClass',5],[],e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,12,e,s,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
_(t9G,e0G)
var oBH=_mz(z,'a',['bind:_init',13,'border',1,'customClass',2,'valueClass',3],[],e,s,gg)
var xCH=_v()
_(oBH,xCH)
var oDH=function(cFH,fEH,hGH,gg){
var cIH=_v()
_(hGH,cIH)
if(_oz(z,20,cFH,fEH,gg)){cIH.wxVkey=1
}
cIH.wxXCkey=1
return hGH
}
xCH.wxXCkey=2
_2z(z,18,oDH,e,s,gg,xCH,'item','index','id')
_(t9G,oBH)
_(a8G,t9G)
_(r,a8G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'] = [$gwx63_XC_46, './packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'] = $gwx63_XC_46( './packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js";define("packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("xlrc",Object.assign({},require("~/v.js").modules,{xlrc:function(e,a,t){t.r(a);var r=t("YeA1"),u={name:"PackageBuy",props:{opt:Object},computed:{packageBuy(){return this.opt.packageBuy},isMultiPackage(){return this.packageBuy&&this.packageBuy.goodsList.length>1}},methods:{goPackageList(){Object(r.a)().dmc.navigate(this.packageBuy.url)}},ud:!0},c=t("9ZMt");a.default=c.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js'});require("packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js");$gwx63_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_47 || [];
function gz$gwx63_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cashback-popup'])
Z([3,'_tic'])
Z([[2,'&&'],[[7],[3,'isCashbackPro']],[[7],[3,'isCashbackProStoredValue']]])
Z(z[1])
Z([[7],[3,'isCashbackPro']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_47=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_47_1()
var lKH=_n('view')
_rz(z,lKH,'class',0,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,2,e,s,gg)){aLH.wxVkey=1
}
else{aLH.wxVkey=2
var tMH=_v()
_(aLH,tMH)
if(_oz(z,4,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
}
aLH.wxXCkey=1
_(r,lKH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'] = [$gwx63_XC_47, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'] = $gwx63_XC_47( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js";define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+PuM",Object.assign({},require("~/v.js").modules,{"+PuM":function(a,t,r){r.r(t);var e={name:"CashBackRule",props:{promotionActivity:Object,isCashbackPro:Boolean,cashbackProData:Boolean,cashbackPro:{type:Object,default:()=>({})}},data:()=>({testData:"111"}),computed:{feedbackLimitDays(){if(!this.isCashbackPro)return null;var{promotion:a={}}=this.cashbackPro,{key:t}=a,{feedbackLimitDays:r}=this.promotionActivity[t];return r},isCashbackProStoredValue(){if(!this.isCashbackPro)return null;var{promotion:a={}}=this.cashbackPro,{key:t}=a,{cashbackType:r}=this.promotionActivity[t];return"storedValue"===r},getCashbackProPopupDesc(){if(!this.isCashbackPro)return"";var{promotion:a={}}=this.cashbackPro,{limitType:t,cashbackLimit:r,activityLimit:e}=a,s="";switch(t){case"mix":s="所有在本店支付的订单中前"+e+"笔订单，同时也是你在本店支付的前"+r+"笔订单，";break;case"buyer":s="你在本店支付的前"+r+"笔订单，";break;case"none":default:s="在本店支付";}return s},cashBackProRuleStr(){if(!this.isCashbackPro)return"";var{cashbackProTitle:a,promotion:t={}}=this.cashbackPro,{startTime:r,endTime:e,cashbackStart:s,cashbackEnd:i,cashbackMethod:c}=t,o=s===i?s+"%":s+"%-"+i+"%",h="random"===c?"随机":"",n=r+" 至 "+e+" 期间，"+this.getCashbackProPopupDesc+"可"+h+"获得订单实付金额"+o+"的"+a+"，运费不参与计算";return this.testData=n,n},cashBackRuleStr(){var{promotion:a={}}=this.cashbackPro,{type:t,limit:r,startTime:e,endTime:s,maxCashBack:i}=a,c="";i&&(c=e+"至"+s+"期间，在本店"+(1===r?"首":"前"+r)+"笔订单支付成功，"+("fixed"===t?"可获得":"可随机获得")+"返现；");return this.testData=c,c}},ud:!0},s=r("9ZMt");t.default=s.default.component(e)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js'});require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js");$gwx63_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_48 || [];
function gz$gwx63_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c761d1'])
Z([3,'_p'])
Z([3,'c68117'])
Z([[8],'tap',[[8],'en',[1,'toggle']]])
Z([3,'c017e4'])
Z([[2,'==='],[[6],[[7],[3,'goodsEstimatePriceData']],[3,'num']],[1,1]])
Z([3,'_tic'])
Z([[7],[3,'vanIconClass']])
Z([3,'arrow'])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'isShowOptimalCoupon']])
Z(z[6])
Z(z[1])
Z([[6],[[7],[3,'estimateCouponShowList']],[1,0]])
Z([[8],'tap',[[8],'en',[1,'handleUmpCouponClick']]])
Z([1,true])
Z([[7],[3,'kdtId']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_48=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_48_1()
var bOH=_n('view')
_rz(z,bOH,'class',0,e,s,gg)
var xQH=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var oRH=_n('view')
_rz(z,oRH,'class',4,e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,5,e,s,gg)){fSH.wxVkey=1
var cTH=_mz(z,'b',['bind:_init',6,'customClass',1,'name',2],[],e,s,gg)
_(fSH,cTH)
}
else{fSH.wxVkey=2
var hUH=_mz(z,'b',['bind:_init',9,'customClass',1,'name',2],[],e,s,gg)
_(fSH,hUH)
}
fSH.wxXCkey=1
fSH.wxXCkey=3
fSH.wxXCkey=3
_(xQH,oRH)
_(bOH,xQH)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,12,e,s,gg)){oPH.wxVkey=1
var oVH=_mz(z,'a',['bind:_init',13,'bind:tap',1,'coupon',2,'data-t',3,'isGrayText',4,'kdtId',5],[],e,s,gg)
_(oPH,oVH)
}
var cWH=_n('c')
_rz(z,cWH,'bind:_init',19,e,s,gg)
_(bOH,cWH)
oPH.wxXCkey=1
oPH.wxXCkey=3
_(r,bOH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'] = [$gwx63_XC_48, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'] = $gwx63_XC_48( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js";define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7LXJ",Object.assign({},require("~/v.js").modules,{"7LXJ":function(t,i,o){o.r(i);var e=o("ONqW"),s="ump",a={props:{goodsSpe:Number,goodsEstimatePriceData:Object,estimateCouponShowList:Array,panelSource:Number,kdtId:Number},data:()=>({show:!1,promotionList:[]}),computed:{vanIconClass(){var t=["estimate-price-intro__icon"];return this.show&&t.push("-rotate"),t.join("")},isCustomerDiscount(){return Object.keys(this.goodsEstimatePriceData).indexOf("customDiscountPromotion")>-1},isTimelimitedDiscount(){return Object.keys(this.goodsEstimatePriceData).indexOf("timeLimitDiscountPromotion")>-1},totalPriceWords(){return this.isTimelimitedDiscount?"限时活动价格共计":this.isCustomerDiscount?"会员价共计":"商品价格共计"},isShowOptimalCoupon(){var{estimatedPriceCoupon:t={}}=this.goodsEstimatePriceData||{},{isHoldCoupon:i=!1}=t;return this.estimateCouponShowList&&this.estimateCouponShowList.length>0&&this.estimateCouponShowList[0].id&&!i}},watch:{goodsEstimatePriceData:{handler(t){var{num:i}=t;Object(e.a)().log({et:"view",ei:1===i?"show_handprice":"show_unit_price",en:1===i?"展示到手价":"展示预估单价",params:{num:i,component:"promotion_panel"}})},immediate:!0,deep:!0}},created(){var{promotionDetailList:t=[]}=this.goodsEstimatePriceData||{};this.promotionList=t.filter(t=>"customerDiscount"!==t.type&&"timelimitedDiscount"!==t.type)},methods:{toggle(){var t;this.show=!this.show;var{num:i}=this.goodsEstimatePriceData,o=(null==(t=this.promotionList)?void 0:t.map(t=>null==t?void 0:t.activityNameTag).join())||"";Object(e.a)().log({et:"click",ei:"click_price_detail",en:"点击优惠明细",params:{num:i,type:o,component:"promotion_panel"}})},handleUmpCouponClick(){var t=this.estimateCouponShowList[0],{id:i,alias:o}=t,a=s;Object(e.a)().log({et:"click",ei:"best_coupon_click",en:"最优券点击",params:{coupon_conditions:t.condition,coupon_name:t.title,discounted_price:t.headValue,index:1,source:this.panelSource,component:"promotion_panel"}}),this.$emit("triggerCouponClick",{id:i,alias:o,type:a})}},ud:!0},n=o("9ZMt");i.default=n.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js'});require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js");$gwx63_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_49 || [];
function gz$gwx63_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'postageRule']])
Z(z[0])
Z([3,'_tic'])
Z([1,false])
Z([3,'c0b873'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[4])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_49=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_49_1()
var lYH=_v()
_(r,lYH)
var aZH=function(e2H,t1H,b3H,gg){
var x5H=_n('view')
var o6H=_mz(z,'a',['bind:_init',4,'border',1,'class',2],[],e2H,t1H,gg)
_(x5H,o6H)
var f7H=_mz(z,'a',['bind:_init',7,'border',1,'class',2],[],e2H,t1H,gg)
_(x5H,f7H)
var c8H=_mz(z,'a',['bind:_init',10,'class',1],[],e2H,t1H,gg)
_(x5H,c8H)
_(b3H,x5H)
return b3H
}
lYH.wxXCkey=4
_2z(z,2,aZH,e,s,gg,lYH,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'] = [$gwx63_XC_49, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'] = $gwx63_XC_49( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js";define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hD6d",Object.assign({},require("~/v.js").modules,{hD6d:function(e,t,a){a.r(t);var r=a("jmjq"),d=a.n(r),i=a("YeA1"),s={DOLLAR:1,PRICE:2},u=0,c={name:"MeetReducePostage",props:{meetReducePostageData:Object,kdtId:Number},computed:{postageRule(){var{preferentialData:e=[],meetType:t}=this.meetReducePostageData;return Object.values(s).includes(t)?e.filter(e=>e.postage).map(e=>{var a,r;return{area:(null==e||null==(a=e.district)?void 0:a.scope)===u?"全国":null==e||null==(r=e.district)?void 0:r.description,type:"支持同城、快递配送",rule:t===s.DOLLAR?"满"+ +d()(e.meet,!0,!1)+"元，免运费":"满"+e.meet+"件，免运费"}}):[]}},methods:{onUrlClick(){var{activityAlias:e}=this.meetReducePostageData;Object(i.a)().dmc.navigate("MeetReduce",{activityId:e,alias:e,kdtId:this.kdtId||0})}},ud:!0},l=a("9ZMt");t.default=l.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js'});require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js");$gwx63_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_50 || [];
function gz$gwx63_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'height: 100%'])
Z([[8],'next',[[8],'en',[1,'handleAuthNext']]])
Z([[7],[3,'kdtId']])
Z([3,'get_coupon'])
Z([3,'position: absolute; width: 100%; height: 100%;'])
Z([3,'separate'])
Z([a,[3,'promotion '],[[7],[3,'promotionClass']]])
Z(z[1])
Z([3,'promotion__inner'])
Z([[8],'tap',[[8],'en',[1,'handlePromotion']]])
Z([3,'promotion__head'])
Z([a,[[2,'?:'],[1,true],[1,'promotion__head-top'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSuper']],[1,'promotion__head-top_vip'],[1,'']]])
Z([[7],[3,'isYuanUnit']])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'unit']],[[2,'!'],[[7],[3,'isYuanUnit']]]])
Z([[6],[[7],[3,'coupon']],[3,'condition']])
Z([[6],[[7],[3,'coupon']],[3,'extraCondition']])
Z([[6],[[7],[3,'coupon']],[3,'tag']])
Z([3,'promotion__content'])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'goodsList']],[[2,'>'],[[6],[[6],[[7],[3,'coupon']],[3,'goodsList']],[3,'length']],[1,0]]])
Z([[7],[3,'tagName']])
Z(z[0])
Z(z[22])
Z([[6],[[7],[3,'coupon']],[3,'valid']])
Z([a,[3,'promotion__action '],[[2,'?:'],[[6],[[7],[3,'coupon']],[3,'actionText']],[1,'promotion__action--has-btn'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'actionText']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'got']]]])
Z([[7],[3,'hasArrow']])
Z([3,'promotion__arrow'])
Z([[7],[3,'isSuper']])
Z(z[0])
Z([3,'#733500'])
Z([3,'arrow'])
Z([3,'18px'])
Z(z[0])
Z([3,'var(--ump-icon, #323233)'])
Z(z[33])
Z([3,'16px'])
Z([[6],[[7],[3,'coupon']],[3,'got']])
Z([[2,'&&'],[[7],[3,'hasRule']],[[7],[3,'showRule']]])
Z([[6],[[7],[3,'guideInfo']],[3,'needGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_50=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_50_1()
var o0H=_mz(z,'a',['bind:_init',0,'bind:next',1,'customStyle',1,'data-t',2,'kdtId',3,'scene',4,'style',5,'type',6],[],e,s,gg)
var cAI=_n('view')
_rz(z,cAI,'class',8,e,s,gg)
var aDI=_mz(z,'view',['bind:tap',9,'class',1,'data-t',2],[],e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',12,e,s,gg)
var oJI=_n('view')
_rz(z,oJI,'class',13,e,s,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,14,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,15,e,s,gg)){cLI.wxVkey=1
}
fKI.wxXCkey=1
cLI.wxXCkey=1
_(bGI,oJI)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,16,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(bGI,xII)
if(_oz(z,17,e,s,gg)){xII.wxVkey=1
}
oHI.wxXCkey=1
xII.wxXCkey=1
_(aDI,bGI)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,18,e,s,gg)){tEI.wxVkey=1
}
var hMI=_n('view')
_rz(z,hMI,'class',19,e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,21,e,s,gg)){oNI.wxVkey=1
var cOI=_v()
_(oNI,cOI)
if(_oz(z,22,e,s,gg)){cOI.wxVkey=1
}
cOI.wxXCkey=1
}
else{oNI.wxVkey=2
var oPI=_v()
_(oNI,oPI)
if(_oz(z,24,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(oNI,lQI)
if(_oz(z,25,e,s,gg)){lQI.wxVkey=1
}
oPI.wxXCkey=1
lQI.wxXCkey=1
}
oNI.wxXCkey=1
_(aDI,hMI)
var aRI=_n('view')
_rz(z,aRI,'class',26,e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,27,e,s,gg)){tSI.wxVkey=1
}
else if(_oz(z,28,e,s,gg)){tSI.wxVkey=2
var eTI=_n('view')
_rz(z,eTI,'class',29,e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,30,e,s,gg)){bUI.wxVkey=1
var oVI=_mz(z,'b',['bind:_init',31,'color',1,'name',2,'size',3],[],e,s,gg)
_(bUI,oVI)
}
else{bUI.wxVkey=2
var xWI=_mz(z,'b',['bind:_init',35,'color',1,'name',2,'size',3],[],e,s,gg)
_(bUI,xWI)
}
bUI.wxXCkey=1
bUI.wxXCkey=3
bUI.wxXCkey=3
_(tSI,eTI)
}
tSI.wxXCkey=1
tSI.wxXCkey=3
_(aDI,aRI)
var eFI=_v()
_(aDI,eFI)
if(_oz(z,39,e,s,gg)){eFI.wxVkey=1
}
tEI.wxXCkey=1
eFI.wxXCkey=1
_(cAI,aDI)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,40,e,s,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,41,e,s,gg)){lCI.wxVkey=1
}
oBI.wxXCkey=1
lCI.wxXCkey=1
_(o0H,cAI)
_(r,o0H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'] = [$gwx63_XC_50, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'] = $gwx63_XC_50( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js";define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("5zVK",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5zVK":function(e,o,i){i.r(o);var t=i("aury"),s=i("Wzyf"),u={props:{coupon:{type:Object,default:()=>({})},hasArrow:Boolean,index:Number,kdtId:Number,showRule:{type:Boolean,default:!1}},computed:{blockHeight(){var{activityLeadInMembershipInfo:e={}}=this.coupon,{needGuide:o}=e,i=this.coupon.goodsList&&this.coupon.goodsList.length>0?112:92;return o&&(i=132),this.hasRule&&this.showRule&&(i+=30),i+"px"},isSuper(){var{matchIdentityType:e,identities:o=[]}=this.coupon;return o.length?o.includes(1):![3,void 0].includes(e)},tagName(){return this.isSuper?"会员专享":""},guideInfo(){var{activityLeadInMembershipInfo:e={}}=this.coupon,{needGuide:o,guideType:i,guideTargetAlias:s}=e;return{needGuide:o,guideTip:t.a[i],guideType:i,guideTargetAlias:s}},isYuanUnit(){return"元"===this.coupon.unit},showDecimal(){return this.coupon.headValue.includes(".")},couponPriceDecimal(){return this.coupon.headValue.split(".")},hasRule(){return!!this.coupon.overlayCopywriting},promotionClass(){var e=this.coupon.goodsList&&this.coupon.goodsList.length>0;return[e?"promotion--showcase":"",this.isSuper?"promotion--vip":"",this.hasRule&&this.showRule?e?"promotion--goodsrule":"promotion--rule":""].join(" ")}},methods:{handleAuthNext(){"open"!==this.$_from?this.$emit("click",this.index):Object(s.b)(this.guideInfo,this.kdtId)},handlePromotion(){this.$_from="promotion"},handleOpen(){this.$_from="open"}},ud:!0},n=i("9ZMt");o.default=n.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js'});require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js");$gwx63_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_51 || [];
function gz$gwx63_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'c50d8d'])
Z([[8],'close',[[8],'en',[1,'closePop']]])
Z([3,'bottom'])
Z([1,true])
Z(z[6])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z([3,'c103a9'])
Z(z[6])
Z([[2,'&&'],[[7],[3,'optimalCouponShowList']],[[2,'>'],[[6],[[7],[3,'optimalCouponShowList']],[3,'length']],[1,0]]])
Z([[7],[3,'showEstimatePrice']])
Z(z[0])
Z(z[1])
Z([[8],'triggerCouponClick',[[8],'en',[1,'handleGetCoupon']]])
Z([[7],[3,'estimateCouponShowList']])
Z([[7],[3,'goodsEstimatePriceData']])
Z([[7],[3,'goodsSpe']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'panelSource']])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'optimalCouponShowList']])
Z(z[22])
Z(z[0])
Z(z[1])
Z([[7],[3,'coupon']])
Z([[8],'tap',[[8],'en',[1,'handleOptimalCouponClick']]])
Z([[7],[3,'index']])
Z(z[6])
Z(z[20])
Z([[7],[3,'showOptimalCouponMoreBtn']])
Z(z[1])
Z([3,'c23cd5'])
Z([[8],'tap',[[8],'en',[1,'unfoldOptimalCouponList']]])
Z(z[0])
Z([3,'#969799'])
Z([3,'dec4b'])
Z([3,'arrow-down'])
Z([3,'12px'])
Z([[2,'&&'],[[7],[3,'formatedGoodsPromotion']],[[2,'>'],[[6],[[7],[3,'formatedGoodsPromotion']],[3,'length']],[1,0]]])
Z([3,'c78475'])
Z([[7],[3,'hasMemberGuide']])
Z(z[44])
Z(z[0])
Z(z[1])
Z([3,'#999'])
Z([[8],'tap',[[8],'en',[1,'showGuide']]])
Z([3,'question-o'])
Z([3,'14px'])
Z(z[42])
Z(z[22])
Z([3,'promotion'])
Z([[7],[3,'formatedGoodsPromotion']])
Z(z[22])
Z(z[0])
Z(z[1])
Z([[7],[3,'promotion']])
Z([[8],'tap',[[8],'en',[1,'onPromotionClick']]])
Z([[6],[[7],[3,'promotion']],[3,'hasExtraDesc']])
Z(z[30])
Z(z[6])
Z(z[20])
Z([[7],[3,'showActivityRule']])
Z([[2,'&&'],[[7],[3,'umpCouponShowList']],[[2,'>'],[[6],[[7],[3,'umpCouponShowList']],[3,'length']],[1,0]]])
Z(z[22])
Z(z[23])
Z([[7],[3,'umpCouponShowList']])
Z(z[22])
Z(z[0])
Z(z[1])
Z(z[28])
Z([[8],'tap',[[8],'en',[1,'handleUmpCouponClick']]])
Z(z[30])
Z(z[6])
Z(z[20])
Z(z[65])
Z([[7],[3,'showRuleBtn']])
Z(z[12])
Z(z[0])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'hidePopUpMore']]])
Z(z[5])
Z(z[6])
Z(z[6])
Z([[7],[3,'isShowMore']])
Z(z[10])
Z(z[6])
Z([[6],[[7],[3,'moreText']],[3,'isShowMeetReducePostage']])
Z(z[0])
Z(z[20])
Z([[6],[[7],[3,'moreText']],[3,'meetReducePostageData']])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[3])
Z([[9],[[8],'close',[[8],'en',[1,'hideCashBackRule']]],[[8],'clickOverlay',[[8],'en',[1,'hideCashBackRule']]]])
Z(z[5])
Z(z[6])
Z(z[6])
Z([[7],[3,'showCashBackRulePop']])
Z(z[0])
Z([[7],[3,'cashbackProData']])
Z([[7],[3,'isCashbackPro']])
Z([[7],[3,'promotionActivity']])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[3])
Z([[9],[[8],'close',[[8],'en',[1,'hideGuide']]],[[8],'clickOverlay',[[8],'en',[1,'hideGuide']]]])
Z(z[5])
Z(z[6])
Z(z[6])
Z([[7],[3,'showGuidePop']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_51=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_51_1()
var fYI=_n('view')
var cZI=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,9,e,s,gg)){h1I.wxVkey=1
var o2I=_mz(z,'scroll-view',['class',10,'scrollY',1],[],e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,12,e,s,gg)){c3I.wxVkey=1
}
var o4I=_v()
_(o2I,o4I)
if(_oz(z,13,e,s,gg)){o4I.wxVkey=1
var xAJ=_mz(z,'e',['bind:_init',14,'bind:triggerCouponClick',1,'data-t',2,'estimateCouponShowList',3,'goodsEstimatePriceData',4,'goodsSpe',5,'kdtId',6,'panelSource',7],[],e,s,gg)
_(o4I,xAJ)
}
var oBJ=_v()
_(o2I,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_mz(z,'c',['bind:_init',26,'bind:tap',1,'coupon',2,'data-t',3,'index',4,'isGrayText',5,'kdtId',6],[],hEJ,cDJ,gg)
_(oFJ,oHJ)
return oFJ
}
oBJ.wxXCkey=4
_2z(z,24,fCJ,e,s,gg,oBJ,'coupon','index','index')
var l5I=_v()
_(o2I,l5I)
if(_oz(z,33,e,s,gg)){l5I.wxVkey=1
var lIJ=_mz(z,'view',['bind:tap',34,'class',1,'data-t',2],[],e,s,gg)
var aJJ=_mz(z,'a',['bind:_init',37,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(lIJ,aJJ)
_(l5I,lIJ)
}
var a6I=_v()
_(o2I,a6I)
if(_oz(z,42,e,s,gg)){a6I.wxVkey=1
var tKJ=_n('view')
_rz(z,tKJ,'class',43,e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,44,e,s,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,45,e,s,gg)){bMJ.wxVkey=1
var oNJ=_mz(z,'a',['bind:_init',46,'bind:tap',1,'color',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(bMJ,oNJ)
}
eLJ.wxXCkey=1
bMJ.wxXCkey=1
bMJ.wxXCkey=3
_(a6I,tKJ)
}
var t7I=_v()
_(o2I,t7I)
if(_oz(z,52,e,s,gg)){t7I.wxVkey=1
var xOJ=_v()
_(t7I,xOJ)
var oPJ=function(cRJ,fQJ,hSJ,gg){
var cUJ=_mz(z,'c',['bind:_init',57,'bind:tap',1,'coupon',2,'data-t',3,'hasArrow',4,'index',5,'isGrayText',6,'kdtId',7,'showRule',8],[],cRJ,fQJ,gg)
_(hSJ,cUJ)
return hSJ
}
xOJ.wxXCkey=4
_2z(z,55,oPJ,e,s,gg,xOJ,'promotion','index','index')
}
var e8I=_v()
_(o2I,e8I)
if(_oz(z,66,e,s,gg)){e8I.wxVkey=1
}
var oVJ=_v()
_(o2I,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'c',['bind:_init',71,'bind:tap',1,'coupon',2,'data-t',3,'index',4,'isGrayText',5,'kdtId',6,'showRule',7],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,69,lWJ,e,s,gg,oVJ,'coupon','index','index')
var b9I=_v()
_(o2I,b9I)
if(_oz(z,79,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(o2I,o0I)
if(_oz(z,80,e,s,gg)){o0I.wxVkey=1
}
c3I.wxXCkey=1
o4I.wxXCkey=1
o4I.wxXCkey=3
l5I.wxXCkey=1
l5I.wxXCkey=3
a6I.wxXCkey=1
a6I.wxXCkey=3
t7I.wxXCkey=1
t7I.wxXCkey=3
e8I.wxXCkey=1
b9I.wxXCkey=1
o0I.wxXCkey=1
_(h1I,o2I)
}
h1I.wxXCkey=1
h1I.wxXCkey=3
_(fYI,cZI)
var x3J=_mz(z,'b',['bind:_init',81,'bind:close',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var o4J=_mz(z,'scroll-view',['class',90,'scrollY',1],[],e,s,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,92,e,s,gg)){f5J.wxVkey=1
var c6J=_mz(z,'f',['bind:_init',93,'kdtId',1,'meetReducePostageData',2],[],e,s,gg)
_(f5J,c6J)
}
else{f5J.wxVkey=2
}
f5J.wxXCkey=1
f5J.wxXCkey=3
_(x3J,o4J)
_(fYI,x3J)
var h7J=_mz(z,'b',['bind:_init',96,'bind:click-overlay',1,'bind:close',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var o8J=_mz(z,'d',['bind:_init',105,'cashbackPro',1,'isCashbackPro',2,'promotionActivity',3],[],e,s,gg)
_(h7J,o8J)
_(fYI,h7J)
var c9J=_mz(z,'b',['bind:_init',109,'bind:click-overlay',1,'bind:close',2,'closeable',3,'customClass',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
_(fYI,c9J)
_(r,fYI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'] = [$gwx63_XC_51, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'] = $gwx63_XC_51( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js";define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HPqt",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{HPqt:function(t,o,i){i.r(o);var e=i("Fcif"),s=i("9ZMt"),a=i("NHEX"),n=i.n(a),h=i("US/N"),p=i("ONqW"),r=i("+66q"),c=i("YeA1"),u=i("tuFO"),l=i.n(u),d=i("AGZf"),m=i("Wzyf"),C=i("mC8k"),v=i("xJ+J"),w={OPTIMAL:"optimal",UMP:"ump"},b=getApp(),g=!1;function P(t){return{alias:t.alias,got:t.disabled,hasShowcase:!1,headValue:t.valueCopywriting,unit:t.unitCopywriting,condition:t.useThresholdCopywriting,extraCondition:t.upperLimitCopywriting,title:t.title,valid:t.validTimeCopywriting,key:"",id:t.id,actionText:t.disabled?"已领取":"立即领取",tag:"",disabled:t.disabled,isNewcomerVoucher:t.isNewcomerVoucher,overlayCopywriting:t.overlayCopywriting}}var y={props:{show:{type:Boolean,default:!1},goodsPromotion:Array,showGoodsCoupon:Boolean,promotionActivity:Object,couponList:Array,kdtId:Number,panelSource:Number,goodsEstimatePriceData:Object,goodsSpe:Number,isCoupon:Boolean,showEstimatePrice:Boolean,templates:Array,showRuleBtn:{type:Boolean,default:!1}},data:()=>({optimalCouponList:[],umpCouponList:[],COUPON_TYPE:w,isShowMore:!1,moreText:{},showCashBackRulePop:!1,showGuidePop:!1,isCashback:!1,isCashbackPro:!1,clickPromotion:{},cashbackProData:{},cashbackProTitle:"",estimateCouponList:[],showAllOptimalCoupon:!1,showComp:!1,showActivityRule:!1}),computed:{hasCouponActivity(){return!!n()(this,"promotionActivity.coupon")},preferentialPrice(){return n()(this,"promotionActivity.coupon.voucherPreferenceCopyWriting","")},optimalPreferentialPrice(){var t=this.preferentialPrice.match(/￥\d+(\.\d+)?.*/g);return t?t[0]:""},optimalCouponShowList(){if(!this.showGoodsCoupon||!this.hasCouponActivity)return[];return!this.umpCouponShowList.length||this.showAllOptimalCoupon?this.optimalCouponList.map(P):this.optimalCouponList.slice(0,1).map(P)},umpCouponShowList(){if(!this.showGoodsCoupon)return[];if(this.hasCouponActivity){var t=this.optimalCouponList.reduce((t,o)=>(t[o.id]=!0,t),{});return(this.umpCouponList||[]).filter(o=>!t[o.id]).slice(0,20).map(P)}return(this.umpCouponList||[]).slice(0,20).map(P).map((t,o)=>Object(e.a)({},t,Object(v.a)(t,o,this.panelSource)))},estimateCouponShowList(){return this.showGoodsCoupon?(this.estimateCouponList||[]).map(P):[]},showOptimalCouponMoreBtn(){return(this.optimalCouponList||[]).length>1&&this.umpCouponShowList.length&&!this.showAllOptimalCoupon},formatedGoodsPromotion(){return(this.goodsPromotion||[]).map(t=>Object(m.a)(t)).slice(0,4).map((t,o)=>Object(e.a)({},t,Object(v.b)(t,o,this.panelSource)))},hasMemberGuide(){var{formatedGoodsPromotion:t}=this;return!!t.filter(t=>t.matchIdentityType||0===t.matchIdentityType).length},ruleBtnName(){return(this.showActivityRule?"收起":"展示")+"活动规则"}},watch:{couponList(t){this.umpCouponList=t},isCashback(t){t&&(this.cashbackProTitle=this.getCashbackProTitle(this.clickPromotion),this.cashbackProData={promotion:this.clickPromotion,cashbackProTitle:this.cashbackProTitle})},show(t){t?(this.showComp=!0,Object(p.a)().log({et:"view",ei:"promotion_panel_view",en:"优惠促销面板曝光",params:{panel_source:this.panelSource,component:"promotion_panel"}}),setTimeout(()=>{this.intersection=Object(C.a)(this).relativeTo(".goods-promotion__popup-wrapper",{top:-80,bottom:-80,threshold:1}).observe(".J-viewlog")},300)):this.intersection&&this.intersection.disconnect()},goodsEstimatePriceData:{handler(t){this.estimateCouponList=[Object(e.a)({},t.estimatedPriceCoupon)]},immediate:!0,deep:!0}},created(){this.umpCouponList=this.couponList||[],this.optimalCouponList=this.getOptimalCouponList()},methods:{unfoldOptimalCouponList(){this.showAllOptimalCoupon=!0},closePop(){this.showAllOptimalCoupon=!1,this.$emit("close")},openPop(){this.$emit("open")},getOptimalCouponList(){var{coupon:t={}}=this.promotionActivity,{couponPreferenceModels:o=[]}=t;return o.slice(0,20).map(t=>(t.disabled=!1,t))},invokeSubscribeDialog(t,o){var{templates:i=[]}=this,e=b.globalData.wxShopGoodsDetailCoupon;i.length>0&&!e?this.$emit("handleShowSubscribeGuide",{templates:i,index:t,umpType:o}):this.handleCouponClick(t,o)},handleUmpCouponClick(t){this.invokeSubscribeDialog(t,w.UMP)},handleOptimalCouponClick(t){this.invokeSubscribeDialog(t,w.OPTIMAL)},handleCouponClick(t,o){var i=null;(i=o===w.UMP?this.umpCouponShowList[t]:this.optimalCouponShowList[t])&&!i.disabled&&(this.handleGetCoupon({id:i.id,alias:i.alias,type:o}),i.clickLog&&Object(p.a)().log(i.clickLog))},showPopUpMore(t){this.moreText=t,this.isShowMore=!0},hidePopUpMore(){this.isShowMore=!1},getCashbackProTitle(){var{key:t}=this.clickPromotion,{cashbackType:o}=this.promotionActivity[t];return"storedValue"===o?"储值金返还":"返现"},onPromotionClick(t){var o=this.goodsPromotion[t];if(this.clickPromotion=o,o){var i=this.formatedGoodsPromotion[t],{clickLog:s}=i;Object(p.a)().log(s);var{more:a,url:n,key:h,alias:u}=o;if("cashbackPro"===h||"cashBack"===h)return this.isCashback=!0,this.isCashbackPro="cashbackPro"===h,this.closePop(),this.showCashBackRule(o);if(a){if("postage"===a.key){var l,d=(null==(l=this.promotionActivity)?void 0:l.meetReduce)||{};this.showPopUpMore(Object(e.a)({meetReducePostageData:d},a,{title:"运费详情",isShowMeetReducePostage:!0}))}else this.showPopUpMore(a);}else[r.h.MEET_REDUCE,r.h.PRESENT].includes(h)?this.openActivity("meetReduce","MeetReduce"):h===r.h.MEET_SEND?this.openActivity(h,"MeetReduce"):h===r.h.SECOND_HALF_DISCOUNT?this.openActivity(h,"SecondHalf"):h===r.h.BALE?this.openActivity(h,"PackageBuy"):h===r.h.PLUS_BUY&&this.openActivity(h,"PlusBuy"),[r.h.CARRIAGE_DISCOUNT,r.h.POSTAGE].includes(h)&&(n?Object(c.a)().dmc.navigate(n):u&&Object(c.a)().dmc.navigate("MeetReduce",{activityId:u,alias:u,kdtId:this.kdtId||0}))}},openActivity(t,o){var{activityAlias:i,alias:e,id:s}=this.getAvtivityByType(t);if(i||e||s){var a=i||e||s;Object(c.a)().dmc.navigate(o,{activityId:a,alias:a,kdtId:this.kdtId||0})}},getAvtivityByType(t){return this.promotionActivity[t]||{}},showCashBackRule(){this.showCashBackRulePop=!0},hideCashBackRule(){this.showCashBackRulePop=!1,this.openPop()},showGuide(){this.showGuidePop=!0},hideGuide(){this.showGuidePop=!1},handleGetCoupon(t){var{id:o,alias:i,type:e}=t;g||(g=!0,Object(h.default)({path:"/wscgoods/getCoupon.json",data:{activityId:o,alias:i,source:"goods_details_"+(e===w.OPTIMAL?"rcmd_take":"take"),requestId:o+"-"+new Date().getTime(),kdtId:this.kdtId,withCredentials:!0}}).then(()=>{g=!1,this.setCouponDisabled(o,e),d.a.success("恭喜你抢到了")}).catch(t=>{var{msg:i="",code:e}=t;161201051===e?this.getGuideInfo(o,i):(g=!1,Object(d.a)(i||"优惠券领取失败，请稍后重试"))}))},getGuideInfo(t,o){Object(h.default)({path:"/wscump/guide-member/get-guide-info.json",data:{guideType:"coupon",voucherActivityId:t}}).then(i=>{i.needGuide?this.jumpToCouponDetail(t):(Object(d.a)(o||"优惠券领取失败，仅限部分用户领取"),g=!1)}).catch(t=>{var{msg:o=""}=t;Object(d.a)(o||"优惠券领取失败，仅限部分用户领取"),g=!1})},jumpToCouponDetail(t){var{kdtId:o}=this;Object(h.default)({path:"/wscump/coupon/get_alias_by_id.json",data:{id:t,kdtId:o}}).then(t=>{var{alias:i}=t;if(!i)throw new Error;var e=l()("/wscump/coupon/fetch?alias="+i+"&shopAutoEnter=1","h5",o),a="/pages/common/webview-page/index?src="+encodeURIComponent(e);return g=!1,Object(c.a)().dmc.navigate("web"===s.default.getEnv()?e:a)}).catch(t=>{var{msg:o=""}=t;g=!1,Object(d.a)(o||"领取失败，请稍后重试")})},setCouponDisabled(t,o){function i(o){return o.id===t&&(o.disabled=!0),o}o===w.OPTIMAL?this.optimalCouponList&&this.optimalCouponList.length&&(this.optimalCouponList=this.optimalCouponList.map(i)):o===w.UMP&&(this.umpCouponList=this.umpCouponList.map(i),this.estimateCouponList=this.estimateCouponList.map(i))},clickRuleBtn(){this.showActivityRule=!this.showActivityRule}},ud:!0};o.default=s.default.component(y)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js'});require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js");$gwx63_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_52 || [];
function gz$gwx63_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e6fc7'])
Z([[6],[[7],[3,'messagesOpt']],[3,'needPicker']])
Z([3,'_tic'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showDatePicker']])
Z(z[5])
Z(z[2])
Z([3,'_p'])
Z(z[8])
Z([[9],[[8],'cancel',[[8],'en',[1,'onPickerCancel']]],[[8],'confirm',[[8],'en',[1,'onPickerConfirm']]]])
Z([[6],[[7],[3,'pickerOpts']],[3,'minDate']])
Z([[6],[[7],[3,'pickerOpts']],[3,'title']])
Z([[6],[[7],[3,'pickerOpts']],[3,'type']])
Z([[6],[[7],[3,'pickerOpts']],[3,'value']])
Z([3,'bd371'])
Z([3,'sku-header'])
Z([3,'c21f9'])
Z(z[2])
Z(z[8])
Z([[8],'preview',[[8],'en',[1,'onPreview']]])
Z([[7],[3,'headerOpt']])
Z([3,'d7e0c'])
Z(z[2])
Z(z[21])
Z([[7],[3,'themeTag']])
Z([3,'sku-price-extra'])
Z(z[2])
Z(z[21])
Z([3,'c7006b'])
Z([3,'sku-group-header'])
Z([[2,'&&'],[[6],[[7],[3,'rowOpt']],[3,'show']],[[7],[3,'showRowSkeleton']]])
Z([[2,'&&'],[[6],[[7],[3,'rowOpt']],[3,'show']],[[7],[3,'showRowBlock']]])
Z(z[2])
Z(z[8])
Z(z[8])
Z([[9],[[8],'preview',[[8],'en',[1,'onPreview']]],[[8],'select',[[8],'en',[1,'onSelect']]]])
Z([[7],[3,'rowOpt']])
Z([[7],[3,'selected']])
Z([3,'sku-group-main'])
Z([[6],[[7],[3,'stepperOpt']],[3,'show']])
Z(z[2])
Z(z[8])
Z(z[8])
Z([[9],[[8],'change',[[8],'en',[1,'onStepperChange']]],[[8],'overLimit',[[8],'en',[1,'onVerLimit']]]])
Z([[7],[3,'stepperOpt']])
Z([[6],[[7],[3,'birtydayInfo']],[3,'customerRelation']])
Z(z[2])
Z(z[8])
Z([[8],'change',[[8],'en',[1,'onBirthdayChange']]])
Z([[7],[3,'birtydayInfo']])
Z([3,'sku-group-footer'])
Z([[6],[[7],[3,'messagesOpt']],[3,'show']])
Z(z[2])
Z(z[8])
Z(z[8])
Z([3,'messages'])
Z([[9],[[8],'dateClick',[[8],'en',[1,'onDateTimeClick']]],[[8],'change',[[8],'en',[1,'onMessageChange']]]])
Z([[7],[3,'messagesOpt']])
Z([[6],[[7],[3,'sku']],[3,'skuId']])
Z([3,'sku-group-goods-detail'])
Z([3,'sku-footer-info'])
Z(z[2])
Z(z[8])
Z(z[8])
Z([[9],[[8],'authClick',[[8],'en',[1,'onSubmit']]],[[8],'userAuthorizeShow',[[8],'en',[1,'onUserAuthorizeShow']]]])
Z([[7],[3,'footerOpt']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_52=true;
var x=['./packages/goods-core/@y/gc/components/sku/Container.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_52_1()
var lAK=_n('view')
_rz(z,lAK,'class',0,e,s,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,1,e,s,gg)){aBK.wxVkey=1
var tCK=_mz(z,'a',['bind:_init',2,'position',1,'round',2,'show',3],[],e,s,gg)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,6,e,s,gg)){eDK.wxVkey=1
var bEK=_mz(z,'b',['bind:_init',7,'bind:cancel',1,'bind:confirm',2,'data-t',3,'minDate',4,'title',5,'type',6,'value',7],[],e,s,gg)
_(eDK,bEK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
_(aBK,tCK)
}
var oFK=_n('view')
_rz(z,oFK,'class',15,e,s,gg)
var xGK=_n('slot')
_rz(z,xGK,'name',16,e,s,gg)
_(oFK,xGK)
var oHK=_n('view')
_rz(z,oHK,'class',17,e,s,gg)
var fIK=_mz(z,'c',['bind:_init',18,'bind:preview',1,'data-t',2,'opt',3],[],e,s,gg)
_(oHK,fIK)
var cJK=_n('view')
_rz(z,cJK,'class',22,e,s,gg)
var hKK=_mz(z,'d',['bind:_init',23,'opt',1,'themeTag',2],[],e,s,gg)
_(cJK,hKK)
var oLK=_n('slot')
_rz(z,oLK,'name',26,e,s,gg)
_(cJK,oLK)
var cMK=_mz(z,'e',['bind:_init',27,'opt',1],[],e,s,gg)
_(cJK,cMK)
_(oHK,cJK)
_(oFK,oHK)
_(lAK,oFK)
var oNK=_n('view')
_rz(z,oNK,'class',29,e,s,gg)
var oTK=_n('slot')
_rz(z,oTK,'name',30,e,s,gg)
_(oNK,oTK)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,31,e,s,gg)){lOK.wxVkey=1
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,32,e,s,gg)){aPK.wxVkey=1
var xUK=_mz(z,'f',['bind:_init',33,'bind:preview',1,'bind:select',2,'data-t',3,'opt',4,'selected',5],[],e,s,gg)
_(aPK,xUK)
}
var oVK=_n('slot')
_rz(z,oVK,'name',39,e,s,gg)
_(oNK,oVK)
var tQK=_v()
_(oNK,tQK)
if(_oz(z,40,e,s,gg)){tQK.wxVkey=1
var fWK=_mz(z,'j',['bind:_init',41,'bind:change',1,'bind:over-limit',2,'data-t',3,'opt',4],[],e,s,gg)
_(tQK,fWK)
}
var eRK=_v()
_(oNK,eRK)
if(_oz(z,46,e,s,gg)){eRK.wxVkey=1
var cXK=_mz(z,'h',['bind:_init',47,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(eRK,cXK)
}
var hYK=_n('slot')
_rz(z,hYK,'name',51,e,s,gg)
_(oNK,hYK)
var bSK=_v()
_(oNK,bSK)
if(_oz(z,52,e,s,gg)){bSK.wxVkey=1
var oZK=_mz(z,'g',['bind:_init',53,'bind:change',1,'bind:date-click',2,'data-ref',3,'data-t',4,'opt',5,'skuId',6],[],e,s,gg)
_(bSK,oZK)
}
var c1K=_n('slot')
_rz(z,c1K,'name',60,e,s,gg)
_(oNK,c1K)
lOK.wxXCkey=1
aPK.wxXCkey=1
aPK.wxXCkey=3
tQK.wxXCkey=1
tQK.wxXCkey=3
eRK.wxXCkey=1
eRK.wxXCkey=3
bSK.wxXCkey=1
bSK.wxXCkey=3
_(lAK,oNK)
var o2K=_n('slot')
_rz(z,o2K,'name',61,e,s,gg)
_(lAK,o2K)
var l3K=_mz(z,'i',['bind:_init',62,'bind:auth-click',1,'bind:user-authorize-show',2,'data-t',3,'opt',4],[],e,s,gg)
_(lAK,l3K)
aBK.wxXCkey=1
aBK.wxXCkey=3
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/Container.wxml'] = [$gwx63_XC_52, './packages/goods-core/@y/gc/components/sku/Container.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/Container.wxml'] = $gwx63_XC_52( './packages/goods-core/@y/gc/components/sku/Container.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/Container";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/Container.js";define("packages/goods-core/@y/gc/components/sku/Container.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/TU8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/TU8":function(e,t,s){s.r(t);var i=s("Fcif"),u=s("42tT"),n=s("Bg0V"),r=s("fSlU"),a=s("gLTC"),o={mixins:[u.a],props:{showRowSkeleton:{type:Boolean,default:!1},show:{type:Boolean,default:!1},showRowBlock:{type:Boolean,default:!0},sku:{type:Object,default:()=>({})},goods:{type:Object,default:()=>({})},safeAreaInsetBottom:{type:Boolean,default:!0},kdtId:Number,initialSku:{type:Object,default:()=>({})},pointsConfig:{type:Object,default:()=>({})},messageConfig:{type:Object,default:()=>({})},multiSkuDecision:{type:Object,default:()=>({})},skuConfig:{type:Object,default:()=>({})},event:{type:Object,default:()=>({})},extraData:{type:Object,default:()=>({})},customStyle:{type:String,default:""},baseConfig:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({plain:!1})}},data:()=>({showDatePicker:!1,skeletonInfo:{}}),mounted(){this.$emit("init")},destroyed(){this.clearSkuGlobalData&&this.clearSkuGlobalData()},methods:{emitNumChange(){this.$emit("num-change",this.stepperOpt.selectedNum)},emitSelected(){var e;this.$emit("selected",{selectedSkuComb:this.selectedSkuComb,selectedSkuValues:this.selectedSkuValues,pluginsResult:null==(e=this.extraData)?void 0:e.pluginsResult,headerOpt:this.headerOpt})},emitPreview(e){this.$emit("preview",e)},onVerLimit(e){this.$emit("over-limit",e)},onDateTimeClick(e){this.pickerOpts=e,this.showDatePicker=!0},onSubmit(e){var{birthdayInfo:t={}}=this.sku;Object(r.a)(e,{sku:this.sku,goods:this.goods,multiSkuDecision:this.multiSkuDecision,selectedSkuComb:this.selectedSkuComb,skuTree:this.rowOpt.tree,selectedNum:this.stepperOpt.selectedNum,selectedSkuEntries:this.selectedSkuEntries,event:this.event,extraData:this.extraData,messageValues:this.messageValues,birthdayVal:Object(i.a)({},this.birthdayVal,{birthdayRelationNetOrderMark:!(null==t||!t.customerRelation)}),isSkuCombSelected:this.isSkuCombSelected,selectedText:this.selectedText}).then(e=>{var{eventName:t,data:s}=e;t&&(this.birthdayVal&&this.birthdayVal.key&&Object(a.a)(Object(i.a)({},this.birthdayVal,this.goods)),this.$emit(t,s))})},onPickerCancel(){this.showDatePicker=!1},onPickerConfirm(e){var{type:t,index:s}=this.pickerOpts;"time"!==t&&(e=Object(n.a)(new Date(e),t)),this.$refs.messages.onDateTimerPicker(s,{detail:{value:e}}),this.onPickerCancel()},onUserAuthorizeShow(e){this.$emit("user-authorize-show",e)}},ud:!0},c=s("9ZMt");t.default=c.default.component(o)},"42tT":function(e,t,s){var i=s("nKXO"),u=s.n(i),n=s("Fcif"),r=s("KEq0"),a=s.n(r),o=s("NHEX"),c=s.n(o),l=s("5Xe+"),d=s.n(l),m=s("Nvad");function k(e){return function(t){return Object.prototype.toString.call(t)==="[object "+e+"]"}}var h={isNumber:k("Number"),isString:k("String"),isBoolean:k("Boolean"),isNull:k("Null"),isUndefined:k("Undefined"),isSymbol:k("Symbol"),isFunction:k("Function"),isPureObject:k("Object"),isArray:k("Array")};function S(e,t){void 0===e&&(e=[]),void 0===t&&(t=[]);var s=[];return e.forEach(e=>{t.forEach(t=>{(h.isPureObject(e)&&h.isPureObject(t)&&e.type!==t.type||h.isString(e)&&h.isString(t)&&t!==e||h.isString(t)&&h.isPureObject(e)&&t!==e.text||h.isString(e)&&h.isPureObject(t)&&e!==t.text)&&s.unshift(e)})}),s}function v(e){var{selectedSkuComb:t,sku:s,goods:i}=e,u=s.priceTags||s.tags||[],n=t||s,{priceTitle:r,notShowPriceTitle:a}=n,{priceTags:o=[]}=i||{};if(a)return[...o];var c=[];if(t&&!t.noneSku){if(Array.isArray(r))c=[...S(u,r),...r];else if(r){c=[...S(u,[r]),r]}else c=u;}else c=u;return[...c,...o]}var f=s("Tr24"),b=s("TtQZ"),p=s("dKdR"),g=s("cJj0");function y(e,t){var s=function(e,t){var s=(null==e?void 0:e.limit)||{},{quotaCycle:i,startSaleNum:u}=s,{buyWayText:r,showPeriodText:a}=e;return Object(n.a)({},s,{quotaPeriod:i||0,startSaleNum:u||1,buyWayText:r,showPeriodText:a,quota:t})}(e,t),i=Object(p.b)(s),{hideQuotaText:u}=e;return u?"":i||""}function x(e,t){var{limit:s={}}=e,i=function(e){var{quota:t,singleQuota:s,quotaUsed:i}=e;return!!s&&(!t||t-i>s)}(s),u=function(e,t){return t?null==e?void 0:e.singleQuota:(null==e?void 0:e.quota)||0}(s,i),n=function(e,t){return t?0:(null==e?void 0:e.quotaUsed)||0}(s,i),r=y(e,u),{stepperLimit:a,limitType:o}=function(e,t,s){var i=e-t,u=function(e,t,s){return e>0&&e-t<=s}(e,t,s);return{stepperLimit:u?Math.max(0,i):s,limitType:u?g.b.QUOTA_LIMIT:g.b.STOCK_LIMIT}}(u,n,t);return{quotaText:r,quota:u,quotaUsed:n,stepperLimit:a,limitType:o}}var O=s("9ZMt"),T=s("tS13"),F=s("gBZH");function C(e,t,s){var{authTypeList:i,authScene:u,accountUnionScene:n,skuScene:r}=e;return t||(i||[]).length>0||s?"":u||n||""}function D(e,t,s){return t?[]:s?["mobile"]:e.authTypeList||[]}function j(e,t,s){var{skuScene:i}=s,u=(null==e?void 0:e.isHaitao)&&i!==T.c.ADD_CART,n=function(e,t){if("qq"!==O.default.getEnv())return!1;var{noNeedUnionScene:s}=e;if(void 0!==s)return s;var{accountUnionScene:i}=t;return[F.a.ADD_CART,F.a.NORMAL_BUY].includes(i)}(t,s);return{authScene:C(s,n,u),authTypeList:D(s,n,u)}}function _(e,t,s){var i=!Object(b.g)(null==t?void 0:t.tree),{picture:u}=e,{currentImage:n,selectedText:r,selectedSkuComb:o,pointsConfig:l,extraData:{view:k}}=s,{pricePrefix:h,priceSymbol:S="￥",hideStock:f}=t,{showPrice:p,showOldPrice:g}=function(e){var{sku:t,selectedSkuComb:s,pointsConfig:i,view:u}=e,n=d()(t,["price","oldPrice","minPrice","maxPrice","oldMinPrice","oldMaxPrice","pointsPriceText","pointsPrice","priceRangeTypeStart"]);if(s&&!t.noneSku&&(null==u||!u.showPriceRange)){var{price:r,oldPrice:a,pointsPriceText:o,pointsPrice:c}=s;n={price:r,oldPrice:a,pointsPriceText:o,pointsPrice:c}}var{price:l=-1,showPriceRange:k}=u||{};return-1===l||k||Object.assign(n,u),Object(m.a)(n,null==i?void 0:i.name)}({sku:t,selectedSkuComb:o,pointsConfig:l,view:k}),y=c()(t,"stockUnit","件"),x=c()(t,"stockThreshold",50),O=o?null==o?void 0:o.stockNum:t.stockNum;return{showImage:i,pricePrefix:h,priceSymbol:S,price:Object(m.b)(p),oldPrice:Object(m.b)(g),stockThreshold:x,stockNum:O,stockUnit:y,selectedText:r,hideStock:(null==k?void 0:k.hideStock)||(null==o?void 0:o.hideStock)||f,headerImage:a()(n||u,"small"),tags:(null==k?void 0:k.tags)||v({goods:e,sku:t,selectedSkuComb:o})}}function N(e,t){var{kdtId:s,skuConfig:i,event:u,selectedSkuComb:r}=t,{authAllowDeny:a,skuScene:o}=u,{stockRemindStatus:c,showStockLackReminder:l}=e,{authScene:m,authTypeList:k}=j(e,i,u);return{buttons:(e=>{var{skuScene:t,buyText:s,addCartText:i,previewText:u,disableText:r,customBtnText:a,customBtnStyle:o,isCustomBtnDisabled:c,noNeedUnionScene:l,auth:d,selectedSkuComb:m,stockRemindStatus:k,showStockLackReminder:h}=e,S=[],v={noNeedUnionScene:l,auth:d,disable:!1},f=Object(n.a)({primary:!0,submitAction:T.d.TRADE_SUBMIT,skuScene:T.c.BUY,text:s||"立即购买"},v),b=Object(n.a)({primary:!1,submitAction:T.d.TRADE_SUBMIT,skuScene:T.c.ADD_CART,text:i||"加入购物车"},v);switch(h&&0===(null==m?void 0:m.stockNum)&&(t=T.c.SUBSCRIBE),t){case T.c.ADD_CART:S=[b];break;case T.c.SEL_SKU:S=[b,f];break;case T.c.BUY:f.text=s||"下一步",S=[f];break;case T.c.DISABLE:f.text=r||"此商品限制购买",f.submitAction=T.d.BREAK,f.skuScene=T.c.CUSTOM,f.disable=!0,S=[f];break;case T.c.PREVIEW_SKU:f.text=u||"我知道了",f.submitAction=T.d.BREAK,f.skuScene=T.c.CUSTOM,f.disable=!0,S=[f];break;case T.c.SUBSCRIBE:var{id:p}=m,g=k[p],y=g?"已提醒补货":"缺货中，提醒商家补货";f.text=y,f.submitAction=T.d.SUBSCRIBE,f.skuScene=T.c.SUBSCRIBE,f.disable=g,S=[f];break;case T.c.CUSTOM:f.text=a||"我知道了",f.submitAction=T.d.CUSTOM,f.skuScene=T.c.CUSTOM,f.disable=c,f.customBtnStyle=o,S=[f];}return S})(Object(n.a)({skuScene:o,auth:{authStyle:g.a,authTypeList:k,authScene:m,authAllowDeny:a}},d()(i,["buyText","addCartText","previewText","disableText","customBtnText","customBtnStyle","isCustomBtnDisabled","noNeedUnionScene"]),{stockRemindStatus:c,showStockLackReminder:l,selectedSkuComb:r})),kdtId:s}}var I=s("fSlU");t.a={data:()=>({pickerOpts:{},headerOpt:{},rowOpt:{},messagesOpt:{},birtydayInfo:{},stepperOpt:{},footerOpt:{},selected:{}}),logicData:()=>({hasInit:!1,selectedSkuComb:null,currentImage:"",selectedText:"",skuValue:{},selectTextExtra:{selectValueList:[],unSelectNameList:[]},selectedSkuValues:[],messageValues:[],birthdayVal:{},loggerParams:{},selectedSkuEntries:{keys:[],values:[]}}),watch:{goods:{handler(e,t){var s,i;void 0===t&&(t={}),!((null==e?void 0:e.alias)!==(null==(s=t)?void 0:s.alias)||(null==e?void 0:e.id)!==(null==(i=t)?void 0:i.id))||u.a.isEmpty(t)?this.skuInit():this.resetSku()},immediate:!0},sku:{handler(){this.skuInit()},immediate:!0},skuConfig(){this.updateFooter()},event(e,t){var s,{resetSku:i=!1,resetStepperOnHide:u=!0}=(null==(s=this.event)?void 0:s.skuOptions)||{};((null==e?void 0:e.activityName)!==(null==t?void 0:t.activityName)||i)&&this.resetSku(),u&&this.updateStepper(!0),(null==e?void 0:e.skuScene)!==(null==t?void 0:t.skuScene)&&this.updateFooter()},extraData:{handler(e,t){JSON.stringify(e)!==JSON.stringify(t)&&this.onExtraDataChange(e)},deep:!0},show:{handler(e){var t,s,i;e&&(this.setSimpleSkuList(null==(t=this.sku)?void 0:t.list),null==(s=this.emitSelected)||s.call(this),null==(i=this.initAddressObserver)||i.call(this))},immediate:!0}},methods:{skuInit(){var e;if(!u.a.isEmpty(this.goods)&&!u.a.isEmpty(this.sku)){var t,s,i;this.birtydayInfo=this.sku.birthdayInfo||{},this.messagesOpt=function(e,t){var{messages:s=[]}=e;return{show:!(null==s||!s.length),messages:s,messageConfig:t,needPicker:s.length&&s.some(e=>["date","time","datetime"].indexOf(e.type)>-1)}}(this.sku,this.messageConfig),this.skeletonInfo=(t=this.sku,s=null==t?void 0:t.tree.length,{class:"sku-row-skeleton--"+((i=Object(b.g)(null==t?void 0:t.tree))?NaN:"normal"),height:89*(s-1)+(i?213:89)+"px"}),this.rowOpt=function(e,t,s){var{multiSkuDecision:i,skuScene:u,selected:n,skuValue:r}=s,{tree:a,list:o,isShowOldPrice:c=!1,activityInfo:l,disableSoldoutSku:d=!0}=e,{activityType:m}=l||{},k=Object(f.a)({tree:a,multiSkuDecision:i,list:o,isShowOldPrice:c,skuScene:u,goods:t,activityType:m});return{show:!(null==k||!k.length),tree:k,skuList:o,disableSoldoutSku:d,selectedSku:n,multiSkuDecision:i,skuScene:u,activityType:m,isShowOldPrice:c}}(this.sku,this.goods,{multiSkuDecision:this.multiSkuDecision||{},skuScene:null==(e=this.event)?void 0:e.skuScene,selected:this.selected,skuValue:this.skuValue});var n=Object(b.a)(this.sku,this.initialSku,this.selected);if(JSON.stringify(n)!==JSON.stringify(this.selected)||this.sku.noneSku)return this.selected=n,void this.onSelect({});this.updateView()}},updateHeader(){this.headerOpt=_(this.goods,this.sku,{currentImage:this.currentImage,selectedSkuComb:this.selectedSkuComb,pointsConfig:this.pointsConfig,selectedText:this.selectedText,extraData:this.extraData})},updateFooter(){this.footerOpt=N(this.goods,{kdtId:this.kdtId,skuConfig:this.skuConfig,event:this.event,selectedSkuComb:this.selectedSkuComb})},updateStepper(e){var t;void 0===e&&(e=!1),this.stepperOpt=function(e){var t,s,{selectedNum:i,sku:u,initialSku:n,extraData:{view:r},selectedSkuComb:a,reset:o}=e,{selectedNum:c}=n||{},l=(null==u||null==(t=u.limit)?void 0:t.startSaleNum)||1,d=(null==u||null==(s=u.limit)?void 0:s.quotaCycle)||0,m=null!=c?c:l,k=l<1?1:l,h=a?null==a?void 0:a.stockNum:u.stockNum,S=(null==r?void 0:r.stockNum)||h,{quotaText:v,stepperLimit:f,limitType:b,quota:p,quotaUsed:g}=x(u,S);return{show:!0,showTitle:!0,showQuotaText:!0,selectedNum:o?m:i||m,stepperMinLimit:k,stepperLimit:f,limitType:b,quotaText:v,startSaleNum:l,quota:p,quotaUsed:g,customOverLimit:!0,disableStepperInput:u.disableStepperInput,stepperTitle:(null==r?void 0:r.stepperTitle)||u.stepperTitle,quotaCycle:d}}({selectedNum:this.stepperOpt.selectedNum,sku:this.sku,initialSku:this.initialSku,extraData:this.extraData,selectedSkuComb:this.selectedSkuComb,reset:e}),void 0!==(null==(t=this.baseConfig)?void 0:t.isShowSkuStepper)&&(this.stepperOpt.show=this.baseConfig.isShowSkuStepper)},updateSelectedText(){this.selectedText=function(e){var{selectTextExtra:t,selectedSkuValues:s,selectedSkuComb:i,selected:u,sku:n,extraData:{view:r}}=e,{selectValueList:a=[],unSelectNameList:o=[]}=(null==r?void 0:r.selectTextExtra)||{},c=[...t.selectValueList,...a],l=[...t.unSelectNameList,...o];if(i&&!l.length){var d=[...s.map(e=>e.name||""),...c];return d.length?"已选 "+d.join(" "):""}var m=((null==n?void 0:n.tree)||[]).filter(e=>!u[e.kS]).map(e=>e.k).concat(l);return m.length?"请选择 "+m.join(" "):""}({selectTextExtra:this.selectTextExtra,selectedSkuValues:this.selectedSkuValues,selectedSkuComb:this.selectedSkuComb,selected:this.selected,sku:this.sku,extraData:this.extraData})},updateView(){this.updateSelectedText(),this.updateHeader(),this.updateFooter(),this.updateStepper()},onMessageChange(e){this.messageValues=e},onBirthdayChange(e){this.birthdayVal=e},onStepperChange(e){var t;Object(I.d)(e,{selectedNum:this.stepperOpt.selectedNum,goods:this.goods,selectedSkuComb:this.selectedSkuComb,sku:this.sku,selectedSkuValues:this.selectedSkuValues}),this.stepperOpt.selectedNum=e,null==(t=this.emitNumChange)||t.call(this)},onSelect(e){var t,{selected:s,currentImage:i,selectedSkuEntries:u,isSkuCombSelected:n,selectedSkuComb:r,selectedSkuValues:a}=Object(I.c)(e,{selected:this.selected,goods:this.goods,sku:this.sku});this.skuValue=e,this.selected=s,i&&(this.currentImage=i),this.selectedSkuComb=r,this.selectedSkuEntries=u,this.isSkuCombSelected=n,this.selectedSkuValues=a,this.updateView(),null==(t=this.emitSelected)||t.call(this)},onPreview(e){var t,s=Object(I.b)(e,{goods:this.goods,sku:this.sku,currentImage:this.currentImage});s&&(null==(t=this.emitPreview)||t.call(this,s))},onExtraDataChange(e){var t,{pluginsResultUpdate:s,viewUpdate:i}=e;s&&this.emitSelected(),i&&!u.a.isEmpty(this.sku)&&(null!=(t=e.view)&&t.selectTextExtra&&this.updateSelectedText(),this.updateHeader(),this.updateStepper())},validate(e){var{noToast:t=!1}=e||{};return Object(I.e)({btn:{},sku:this.sku,goods:this.goods,selectedSkuComb:this.selectedSkuComb,skuTree:this.rowOpt.tree,selectedNum:this.stepperOpt.selectedNum,selectedSkuEntries:this.selectedSkuEntries,event:this.event,extraData:this.extraData,messageValues:this.messageValues,isSkuCombSelected:this.isSkuCombSelected,selectedText:this.selectedText,noToast:t})},resetSku(){this.hasInit=!1,this.selectedSkuComb=null,this.isSkuCombSelected=!1,this.currentImage="",this.selectedText="",this.skuValue={},this.selected={},this.selectTextExtra={selectValueList:[],unSelectNameList:[]},this.selectedSkuValues=[],this.messageValues=[],this.skuInit()},clearSkuGlobalData(){O.default.setGlobal("_goodsCommonSkuList",[])},setSimpleSkuList(e){var t=[];if(Array.isArray(e)&&e.length>0){var s=[1,2,3,4,5];t=e.map(e=>{var t={stockNum:e.stockNum,customDisableSell:e.customDisableSell};return s.forEach(s=>{var i="s"+s;void 0!==e[i]&&(t[i]=e[i])}),t})}O.default.setGlobal("_goodsCommonSkuList",t)}}}},"6us3":function(e,t,s){s.d(t,"a",function(){return u}),s.d(t,"b",function(){return n});var i=s("Fcif");function u(e){return(e||[]).map(e=>{var t,{v:s}=e;if(e.largeImageMode){var u=[],n=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?u:n).push(e)}),s=[...u,...n],t=u.length}return Object(i.a)({},e,{v:s,topLength:t})})}function n(e,t){var s=function(e){var t=[],s=function(e){var{v:s,kS:u,kId:n}=e;s&&s.forEach(e=>{(e.previewImgUrl||e.imgUrl)&&t.push(Object(i.a)({},e,{ks:u,kId:n}))})};for(var u of e)s(u);return t}(e.tree);return{imageList:s,imageUrls:s.map(e=>e.defaultSkuImg?t.picture+"#"+e.id:e.imgUrl)}}},"9Eee":function(e,t,s){s.d(t,"b",function(){return o}),s.d(t,"a",function(){return c}),s.d(t,"c",function(){return l});var i=s("Fcif"),u=s("5Xe+"),n=s.n(u),r=s("TtQZ"),a=s("Bg0V");function o(e){var{isSkuCombSelected:t,sku:s,selectedSkuEntries:u}=e;return t?null!=s&&s.noneSku?Object(i.a)({},n()(s,["price","stockNum","pointsPrice","noneSku"]),{id:s.collectionId}):Object(r.e)(s.list,u):null}function c(e,t){var{couponId:s,pluginsResult:u,module:n,activityName:a,tradeData:o}=e,{selectedSkuEntries:c,skuTree:l}=t||{},d=Object(r.b)(c,l);return{submitAction:null==e?void 0:e.submitAction,skuScene:null==e?void 0:e.skuScene,activityName:a,skuData:o,couponId:s,pluginsResult:u,module:n,extraParams:Object(i.a)({},e,{skuNameForLog:d})}}function l(e){var{btn:t,sku:s,goods:i,selectedSkuComb:u,skuTree:n,selectedNum:r,selectedSkuEntries:o,event:l,extraData:d,messageValues:m,birthdayVal:k}=e,h=l.submitAction||t.submitAction,S=t.skuScene||l.skuScene;return c({couponId:s.couponId,pluginsResult:null==d?void 0:d.pluginsResult,module:null==l?void 0:l.module,activityName:null==l?void 0:l.activityName,submitAction:h,skuScene:S,tradeData:{goodsId:i.id,selectedSkuComb:u,messages:Object(a.c)(m),birthdayVal:k,selectedNum:r||1,cartMessages:Object(a.b)(m,s.messages)}},{skuTree:n,selectedSkuEntries:o})}},Bg0V:function(e,t,s){s.d(t,"a",function(){return n}),s.d(t,"c",function(){return r}),s.d(t,"b",function(){return a});var i=s("JijB"),u=s.n(i);function n(e,t){return void 0===t&&(t="date"),e?"datetime"===t?u()(e,"YYYY-MM-DD HH:mm"):u()(e,"YYYY-MM-DD"):""}function r(e){return e.reduce((e,t,s)=>(e["message_"+s]=t.value,e),{})}function a(e,t){return e.reduce((e,s,i)=>(t[i]&&(e[t[i].name]=s.value),e),{})}},Tr24:function(e,t,s){s.d(t,"b",function(){return u}),s.d(t,"a",function(){return n});s("Fcif"),s("gLTC"),s("lCVF");var i=s("6us3");var u=(e,t)=>{var s=null==e?void 0:e.length,{s1NoAffectPrice:i,s2NoAffectPrice:u}=t;return 1===s?!i:2===s?i&&!u||!i&&u:void 0};function n(e){var{tree:t=[],multiSkuDecision:s,skuScene:u}=e;return Object(i.a)(t)}},TtQZ:function(e,t,s){s.d(t,"g",function(){return r}),s.d(t,"e",function(){return a}),s.d(t,"d",function(){return o}),s.d(t,"h",function(){return c}),s.d(t,"b",function(){return l}),s.d(t,"c",function(){return d}),s.d(t,"f",function(){return m}),s.d(t,"a",function(){return k});var i=s("Fcif"),u=s("xers"),n=s.n(u);function r(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var a=(e,t)=>e.find(e=>function(e,t){for(var{keys:s,values:i}=t,u=0;u<s.length;u++){if(+e[s[u]]!=+i[u])return!1}return!0}(e,t))||null,o=(e,t)=>{var{keys:s,values:i}=t;return s.reduce((t,s,u)=>{if(""!==i[s]){var n=e.find(e=>e.kS===s);if(n&&n.v){var r=n.v.find(e=>e.id===+i[u]);r&&(r.skuKeyStr=n.kS,t.push(r))}}return t},[])},c=(e,t,s)=>{if(0===e.length)return!1;var{key:u,valueId:n}=s,r=Object(i.a)({},t,{[u]:n}),a=Object.keys(r).filter(e=>""!==r[e]),o=e.filter(e=>a.every(t=>String(r[t])===String(e[t]))),c=o.reduce((e,t)=>e+=t.stockNum,0),l=o.some(e=>!0!==e.customDisableSell);return c>0&&l},l=(e,t)=>((null==e?void 0:e.keys)||[]).map((s,i)=>{var u=t.find(e=>e.kS===s),n=u.v.find(t=>t.id===e.values[i]);return{k_s:s,k:u.k,k_id:u.kId,v:null==n?void 0:n.name,v_id:null==n?void 0:n.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function m(e){var{sku:t,selectedSkuEntries:s}=e,{noneSku:i,tree:u}=t;return!(!i&&!((e,t)=>{var s=t.values.filter(Boolean);return e.length===s.length})(u,s))}function k(e,t,s){if(void 0===t&&(t={}),s&&!n()(s))return s;var i={};return e.tree.forEach(s=>{for(var u=s.kS,n=0,r=0;r<s.v.length;r++){var a=s.v[r].id;if(c(e.list,i,{key:u,valueId:a})&&(i[u]=a,n+=1),n>1){i[u]=t[u]||"",t[u]||delete i[u];break}}}),i}},URSu:function(e,t,s){Object.defineProperty(t,"__esModule",{value:!0});var i=s("bb6g"),u=i.__importDefault(s("h9bJ")),n=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,u.default)(e)?(s=i.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){s[e]=n(s[e],t[e])}),s):"object"!=typeof t||null===t?i.__assign(i.__assign({},e),t):(s=i.__assign({},e),i.__spreadArray([],Object.keys(s).concat(Object.keys(t)),!0).reduce(function(e,u){var r;return i.__assign(i.__assign({},e),((r={})[u]=n(s[u],t[u]),r))},{}));var s};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var s=e[0];return"object"!=typeof s?s:(0,u.default)(s)?i.__spreadArray([],s,!0):i.__assign({},s)}return e.reduce(function(e,t){return null==e?i.__assign(i.__assign({},e),t):"object"!=typeof e?e:n(e,t)})}},cJj0:function(e,t,s){s.d(t,"b",function(){return i}),s.d(t,"a",function(){return u});var i={QUOTA_LIMIT:0,STOCK_LIMIT:1},u="display: block; width: 100%;"},dKdR:function(e,t,s){var i,u;s.d(t,"b",function(){return o}),s.d(t,"a",function(){return c}),function(e){e[e.forever=0]="forever",e[e.days=1]="days",e[e.weeks=2]="weeks",e[e.months=3]="months",e[e.order=4]="order"}(i||(i={})),function(e){e[e.quotaLimit=0]="quotaLimit",e[e.stockLimit=1]="stockLimit"}(u||(u={}));var n={0:"",1:"每天",2:"每周",3:"每月",4:"每单"};function r(e){var{buyWayText:t="购买"}=e;return t&&"string"==typeof t?[t.slice(0,1),t]:["购","购买"]}function a(e){var{singleQuota:t=-1}=e;return t&&t>0?t:-1}function o(e){var{quota:t=0,quotaUsed:s=0,quotaCycle:i=0,quotaUnit:u="件",startSaleNum:o=1,hideQuotaText:c=!1}=e,l=[];o>1&&l.push(""+o+u+"起售");var d=a(e),[m]=r(e),k=!c&&n[i]?n[i]:"";return d>0&&t-s>=d?l.push("一次限"+m+d+u):t>0&&l.push(k+"限"+m+t+u),l.join("，")}function c(e){var{quota:t=0,quotaUsed:s=0,quotaCycle:u=0,quotaUnit:o="件",startSaleNum:c=1,hideQuotaText:l=!1,limitType:d,action:m}=e;if("minus"===m)return c>1?"该商品"+c+o+"起售哦":"至少选择一"+o+"商品";var k=a(e),[h,S]=r(e),v=!l&&n[u]||"";if("plus"===m){if(0===d){if(k>0&&t-s>=k)return"一次最多能"+S+k+o;var f="该商品"+(u===i.order?"":"每人")+v+"限"+h+t+o;return s>0&&(f+="，\n你之前已"+S+"了"+s+o+"。"),f}return"该商品库存不足"}return""}},fSlU:function(e,t,s){s.d(t,"c",function(){return h}),s.d(t,"b",function(){return S}),s.d(t,"d",function(){return v}),s.d(t,"e",function(){return f}),s.d(t,"a",function(){return b});var i=s("Fcif"),u=s("882d"),n=s("tS13"),r=s("AGZf"),a=s("6us3"),o=s("TtQZ"),c=s("9Eee"),l=s("gLTC");function d(e){return /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(e)}function m(e){e=e.trim();var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),s=/^0[0-9\-]{10,13}$/.test(e),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),u=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||s||i||u}function k(e,t){var{isSkuCombSelected:s,selectedText:u,messageValues:n,birthdayVal:r,messages:a,selectedNum:o,extraData:c}=t;return new Promise((t,r)=>{var l={validate:!0,errorMsg:""};if(0===o?l.errorMsg="商品已经无法购买啦":s?s&&(l.errorMsg=function(e){for(var{messageValues:t,messages:s}=e,i=0;i<s.length;i++){var{value:u=""}=t[i]||{},n=s[i];if(""===u){if(1==+n.required)return("image"===n.type?"上传":"填写")+n.name}else{if("tel"===n.type&&!/^\d+(\.\d+)?$/.test(u))return"请填写正确的数字格式留言";if("mobile"===n.type&&!m(u))return"请输入正确的手机号";if("email"===n.type&&!d(u))return"请填写正确的邮箱";if("id_no"===n.type&&(u.length<15||u.length>18))return"请填写正确的身份证号码"}}}({messageValues:n,messages:a})):l.errorMsg=u,l.errorMsg)return l.validate=!1,r(l);var k=Object.values((null==c?void 0:c.invalidMessage)||{});return k.length?(l.validate=!1,l.errorMsg=k[0],r(l)):t(Object(i.a)({},e,{pluginsResult:null==c?void 0:c.pluginsResult}))})}function h(e,t){var{selected:s,goods:u,sku:n}=t,{skuKeyStr:r,id:a,imgUrl:l,defaultSkuImg:d}=e,m="";l&&(m=d?u.picture+"#"+a:l);var k=r?Object(i.a)({},s,{[r]:+s[r]===a?"":a}):s,h=Object(o.c)(k),S=Object(o.f)({sku:n,selectedSkuEntries:h}),v=Object(c.b)({isSkuCombSelected:S,sku:n,selectedSkuEntries:h}),f=Object(o.d)(n.tree,h);if(!Object.keys(e).length){var b=f.find(e=>!!e.imgUrl);b&&!b.defaultSkuImg&&(m=b.imgUrl)}return{selected:k,currentImage:m,selectedSkuEntries:h,isSkuCombSelected:S,selectedSkuComb:v,selectedSkuValues:f}}function S(e,t){var{goods:s,sku:i,currentImage:n}=t,{type:r,id:o}=e,c={},{imageList:l,imageUrls:d}=Object(a.b)(i,s),{previewOnClickImage:m=!0}=i;if("header"===r){var k=[s.picture,...d],h=n||s.picture;c.current=k.findIndex(e=>e===h),c.urls=k}else c.urls=[...d],c.current=l.findIndex(e=>e.id===o);if(!m)return c.imageList=l,c;c.zIndex=5001,Object(u.d)(c)}function v(e,t){var{selectedNum:s,goods:i,selectedSkuComb:u,sku:n,selectedSkuValues:r}=t;Object(l.d)(s,e,i,(null==u?void 0:u.skuId)||(null==n?void 0:n.collectionId),{selectedSkuValues:r,skuTree:n.tree})}function f(e,t){var{btn:s,sku:i,goods:u,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:l,event:d,extraData:m,messageValues:h,birthdayVal:S,isSkuCombSelected:v,selectedText:f,noToast:b=!1}=e,p=t||Object(c.c)({btn:s,sku:i,goods:u,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:l,event:d,extraData:m,messageValues:h,birthdayVal:S}),{submitAction:g,skuScene:y}=p;return k({submitAction:g,skuScene:y},{selectedNum:o,extraData:m,isSkuCombSelected:v,selectedText:f,messageValues:h,birthdayVal:S,messages:(null==i?void 0:i.messages)||[]}).then(()=>Promise.resolve(p)).catch(e=>{var{validate:t,errorMsg:s}=e;return!t&&s&&(r.a.clear(),!b&&Object(r.a)({message:s,zIndex:99999})),Promise.reject({validate:t,errorMsg:s})})}function b(e,t){var{sku:s,goods:i,multiSkuDecision:u,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m,extraData:k,messageValues:h,birthdayVal:S,isSkuCombSelected:v,selectedText:b}=t;Object(l.b)(e,{sku:s,goods:i,multiSkuDecision:u,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m});var p=m.submitAction||e.submitAction;if(p===n.d.CUSTOM)return Promise.resolve({eventName:"custom"});if(p===n.d.BREAK)return Promise.reject("break");var g=Object(c.c)({btn:e,sku:s,goods:i,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m,extraData:k,messageValues:h,birthdayVal:S});return p===n.d.SUBSCRIBE?Promise.resolve({eventName:"submit",data:g}):f({btn:e,sku:s,goods:i,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m,extraData:k,messageValues:h,birthdayVal:S,isSkuCombSelected:v,selectedText:b},g).then(()=>Promise.resolve({eventName:"submit",data:g}))}},gLTC:function(e,t,s){s.d(t,"e",function(){return l}),s.d(t,"c",function(){return d}),s.d(t,"f",function(){return m}),s.d(t,"d",function(){return k}),s.d(t,"b",function(){return h}),s.d(t,"a",function(){return S});var i=s("Fcif"),u=s("ONqW"),n=s("tS13"),r=s("gBZH"),a=s("Tr24"),o=s("TtQZ"),c=Object(u.a)();function l(e){c.log({et:"view",ei:"show_price",en:"价格标签曝光",params:Object(i.a)({},e,{component:"sku"})})}function d(e){c.log({et:"click",ei:"click_price",en:"价格标签点击",params:Object(i.a)({},e,{component:"sku"})})}function m(e,t){c.log({et:"view",ei:"show_low_stock",en:"库存紧张标签曝光",params:Object(i.a)({},e,{sku_type:t,component:"sku"})})}function k(e,t,s,u,n){var r,{id:a,title:o}=s,{selectedSkuValues:l,skuTree:d}=n,m={num:t,goods_id:a,goods_name:o,sku_id:u,sku_name:(l||[]).map(e=>{var t=d.find(t=>t.v.some(t=>t.id===e.id));return{k:t.k,k_id:t.kId,k_s:t.kS,v:e.name,v_id:e.id}})};e<t?(r=m,c.log({et:"click",ei:"goods_detail_increase_goods_num",en:"商详增加商品数量",params:Object(i.a)({},r)})):e>t&&function(e){c.log({et:"click",ei:"goods_detail_decrease_goods_num",en:"商详减少商品数量",params:Object(i.a)({},e)})}(m)}function h(e,t){var{sku:s,goods:u,multiSkuDecision:l,selectedSkuComb:d,skuTree:m,selectedNum:k,selectedSkuEntries:h,event:S}=t,v=function(e,t,s){var{multiSkuDecision:u,selectedSkuComb:n,skuTree:r,selectedNum:c,selectedSkuEntries:l,event:d}=s,m={goods_id:null==t?void 0:t.id,goods_name:null==t?void 0:t.title,goods_num:c,sku_id:(null==n?void 0:n.id)||(null==n?void 0:n.skuId)||"",sku_name:[],activity_name:d.activityName};if(e.noneSku)return m;var{hotSku:k,stockHotSku:h,skuDifferentialPrice:S}=u,v=2,f=2,b=2;if(k)v=+k.s1==+(null==n?void 0:n.s1)?0:1;else if(h){var p,g=null==(p=r[r.length-1])?void 0:p.kS;f=+h[g]==+(null==n?void 0:n[g])?0:1}return S&&(Object(a.b)(r,u)?b=0:r.find(e=>e.isShowPrice)&&(b=1)),Object(i.a)({},m,{isshow_hot:v,isshow_low:f,is_show:b,sku_name:Object(o.b)(l,r)})}(s,u,{multiSkuDecision:l,selectedSkuComb:d,skuTree:m,selectedNum:k,selectedSkuEntries:h,event:S}),{skuScene:f,auth:b}=e;if(f&&v){var p,g={et:"click",params:Object(i.a)({},v,{component:"sku"})};f===n.c.BUY?g=Object(i.a)({},g,{ei:"click_order",en:"点击确认下单"}):f===n.c.ADD_CART&&(g=Object(i.a)({},g,{ei:"click_add",en:"点击确认加购"})),c.log(g),b&&b.authScene===r.a.POINTS_BUY&&(p=v,c.log({et:"click",ei:"exchange_goods_by_score",en:"积分兑换商品",params:Object(i.a)({},p)}))}}function S(e){c.log({et:"custom",ei:"birthday_relation_net_msg",en:"生日关系网祝福语",params:Object(i.a)({},e)})}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/Container.js'});require("packages/goods-core/@y/gc/components/sku/Container.js");$gwx63_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_53 || [];
function gz$gwx63_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_53=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_53_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'] = [$gwx63_XC_53, './packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'] = $gwx63_XC_53( './packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js";define("packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cbYr",Object.assign({},require("~/v.js").modules,{cbYr:function(e,t,r){r.r(t);var i={props:{name:String,itemKey:String,selectedKey:String},computed:{choosed(){return this.selectedKey===this.itemKey}},methods:{onSelect(){this.$emit("select",{key:this.itemKey,name:this.name})}},ud:!0},s=r("9ZMt");t.default=s.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js'});require("packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js");$gwx63_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_54 || [];
function gz$gwx63_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'_tic'])
Z([1,true])
Z([1,false])
Z([3,'e9f3a'])
Z(z[3])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'type']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_54=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_54_1()
var e6K=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var b7K=_mz(z,'a',['bind:_init',2,'center',1,'enableNative',2,'inputClass',3,'isLink',4,'label',5,'placeholder',6,'readonly',7,'required',8,'type',9,'value',10],[],e,s,gg)
_(e6K,b7K)
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'] = [$gwx63_XC_54, './packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'] = $gwx63_XC_54( './packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/DateTimeField";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/DateTimeField.js";define("packages/goods-core/@y/gc/components/sku/components/DateTimeField.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Fs2Y",Object.assign({},require("~/v.js").modules,{Fs2Y:function(e,t,a){a.r(t);var i={date:"选择年月日",time:"选择时间",datetime:"选择日期时间"},s={props:{message:{type:Object,default:()=>({})},value:{type:String,default:""},index:Number},data(){return{showDatePicker:!1,currentDate:"time"===this.message.type?"":new Date().getTime(),minDate:new Date(new Date().getFullYear()-150,0,1).getTime()}},computed:{title(){var{message:e}=this;return i[e.type]}},watch:{value(e){var t=e.replace(/-/g,"/");switch(this.message.type){case"time":this.currentDate=t;break;case"date":case"datetime":this.currentDate=new Date(t).getTime();}}},methods:{onClick(){var{type:e}=this.message;this.$emit("date-click",{value:this.currentDate,type:e,index:this.index,title:i[e],minDate:"time"===e?"":this.minDate})}}},r=a("9ZMt");t.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/DateTimeField.js'});require("packages/goods-core/@y/gc/components/sku/components/DateTimeField.js");$gwx63_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_55 || [];
function gz$gwx63_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'btnItem'])
Z([[6],[[7],[3,'opt']],[3,'buttons']])
Z(z[0])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authAllowDeny']])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authTypeList']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[7])
Z([3,'a2636'])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authStyle']])
Z([[9],[[8],'next',[[9],[[8],'en',[1,'onBtnClick']],[[8],'args',[[4],[[5],[[7],[3,'btnItem']]]]]]],[[8],'authPopupShow',[[8],'en',[1,'onPopupShow']]]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authScene']])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_55=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_55_1()
var x9K=_v()
_(r,x9K)
var o0K=function(cBL,fAL,hCL,gg){
var cEL=_mz(z,'a',['allowDeny',4,'authTypeList',1,'bind:_init',2,'bind:auth-popup-show',3,'bind:next',4,'class',5,'customStyle',6,'data-t',7,'kdtId',8,'scene',9,'type',10],[],cBL,fAL,gg)
_(hCL,cEL)
return hCL
}
x9K.wxXCkey=4
_2z(z,2,o0K,e,s,gg,x9K,'btnItem','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'] = [$gwx63_XC_55, './packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'] = $gwx63_XC_55( './packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuAction";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuAction.js";define("packages/goods-core/@y/gc/components/sku/components/SkuAction.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("f68e",Object.assign({},require("~/v.js").modules,{f68e:function(e,t,r){r.r(t);var o={props:{opt:Object},methods:{onBtnClick(e){this.$emit("auth-click",e)},onPopupShow(e){this.$emit("user-authorize-show",e)}},ud:!0},i=r("9ZMt");t.default=i.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuAction.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuAction.js");$gwx63_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_56 || [];
function gz$gwx63_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-birthday'])
Z([3,'key'])
Z([3,'val'])
Z([[7],[3,'optVals']])
Z(z[1])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'select',[[8],'en',[1,'onSelect']]])
Z([[7],[3,'i']])
Z([[7],[3,'key']])
Z([[7],[3,'val']])
Z([[7],[3,'birthdayKey']])
Z(z[5])
Z([[2,'&&'],[[7],[3,'birthdayKey']],[[7],[3,'isShowBirthdayText']]])
Z([1,true])
Z(z[5])
Z(z[6])
Z([3,'birthday-input'])
Z([[8],'input',[[8],'en',[1,'onMessage']]])
Z([3,'祝福语'])
Z([3,'100'])
Z([3,'请填写祝福语'])
Z([[7],[3,'birthdayText']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_56=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_56_1()
var lGL=_n('view')
_rz(z,lGL,'class',0,e,s,gg)
var tIL=_v()
_(lGL,tIL)
var eJL=function(oLL,bKL,xML,gg){
var fOL=_mz(z,'b',['bind:_init',5,'bind:select',1,'data-t',2,'index',3,'itemKey',4,'name',5,'selectedKey',6],[],oLL,bKL,gg)
_(xML,fOL)
return xML
}
tIL.wxXCkey=4
_2z(z,3,eJL,e,s,gg,tIL,'val','key','key')
var aHL=_v()
_(lGL,aHL)
if(_oz(z,13,e,s,gg)){aHL.wxVkey=1
var cPL=_mz(z,'a',['alwaysEmbed',14,'bind:_init',1,'bind:input',2,'class',3,'data-t',4,'label',5,'maxlength',6,'placeholder',7,'value',8],[],e,s,gg)
_(aHL,cPL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
_(r,lGL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'] = [$gwx63_XC_56, './packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'] = $gwx63_XC_56( './packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuBirthday";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js";define("packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("RqEb",Object.assign({},require("~/v.js").modules,{RqEb:function(t,e,i){i.r(e);var r={props:{opt:Object,skuId:Number},data:()=>({birthdayText:"",birthdayKey:"",birthdayName:"",isShowBirthdayText:!1}),computed:{subTitleText(){var{remark:t}=this.opt;return t?"("+t+")":""},optVals(){var{customerRelation:t}=this.opt;return t||{}}},methods:{onSelect(t){var{key:e,name:i}=t,{blessingMessage:r={}}=this.opt;this.birthdayKey=e,this.birthdayName=i,this.birthdayText=r[e]||"",this.isShowBirthdayText=!!r[e],this.$nextTick(()=>{var t;this.baseEvent();var e=null==(t=document)?void 0:t.querySelector(".birthday-input");null==e||e.scrollIntoView()})},baseEvent(){this.$emit("change",{text:this.birthdayText,key:this.birthdayKey,name:this.birthdayName})},onMessage(t){if(void 0!==t){var{value:e=""}=t||{};this.birthdayText=e,this.$nextTick(()=>{this.baseEvent()})}}},ud:!0},a=i("9ZMt");e.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js");$gwx63_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_57 || [];
function gz$gwx63_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'showImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_57=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_57_1()
var oRL=_v()
_(r,oRL)
if(_oz(z,0,e,s,gg)){oRL.wxVkey=1
}
oRL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'] = [$gwx63_XC_57, './packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'] = $gwx63_XC_57( './packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuImage";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuImage.js";define("packages/goods-core/@y/gc/components/sku/components/SkuImage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("fFSP",Object.assign({},require("~/v.js").modules,{fFSP:function(e,t,r){r.r(t);var s={props:{opt:Object},externalClasses:["custom-class"],methods:{onImageClick(){this.$emit("preview",{type:"header"})}},ud:!0},a=r("9ZMt");t.default=a.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuImage.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuImage.js");$gwx63_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_58 || [];
function gz$gwx63_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([3,'index'])
Z([3,'message'])
Z([[7],[3,'messageList']])
Z([3,'name'])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'image']])
Z([3,'_tic'])
Z([3,'fe5b0__image-cell'])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([3,'6.2em'])
Z([3,'_p'])
Z([a,[3,'c9a4d0 '],[[2,'?:'],[[6],[[6],[[7],[3,'messageValues']],[[7],[3,'index']]],[3,'value']],[1,'c59fee'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onChoose']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z(z[6])
Z([3,'photograph'])
Z([3,'18px'])
Z(z[6])
Z([3,'#fff'])
Z([3,'cross'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'date']],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'time']]],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'datetime']]])
Z(z[6])
Z(z[11])
Z(z[11])
Z([[9],[[8],'dateClick',[[8],'en',[1,'onDateTimeClick']]],[[8],'confirm',[[9],[[8],'en',[1,'onDateTimerPicker']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]]])
Z([[7],[3,'index']])
Z([[7],[3,'message']])
Z([[6],[[6],[[7],[3,'messageValues']],[[7],[3,'index']]],[3,'value']])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'idcard']])
Z([1,true])
Z(z[6])
Z(z[11])
Z(z[11])
Z([1,false])
Z([[2,'!'],[[6],[[7],[3,'message']],[3,'multiple']]])
Z([3,'c4b615'])
Z([[9],[[8],'blur',[[8],'en',[1,'onInputBlur']]],[[8],'input',[[9],[[8],'en',[1,'onInput']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]]])
Z(z[9])
Z([3,'200'])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[8])
Z([[6],[[7],[3,'message']],[3,'type']])
Z(z[27])
Z(z[6])
Z(z[29])
Z(z[6])
Z(z[11])
Z(z[11])
Z(z[34])
Z(z[36])
Z(z[9])
Z(z[38])
Z(z[39])
Z(z[8])
Z(z[41])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_58=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_58_1()
var oTL=_v()
_(r,oTL)
if(_oz(z,0,e,s,gg)){oTL.wxVkey=1
var lUL=_v()
_(oTL,lUL)
var aVL=function(eXL,tWL,bYL,gg){
var x1L=_n('view')
var o2L=_v()
_(x1L,o2L)
if(_oz(z,5,eXL,tWL,gg)){o2L.wxVkey=1
var f3L=_mz(z,'a',['bind:_init',6,'class',1,'required',2,'title',3,'titleWidth',4],[],eXL,tWL,gg)
var c4L=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],eXL,tWL,gg)
var h5L=_mz(z,'b',['bind:_init',14,'name',1,'size',2],[],eXL,tWL,gg)
_(c4L,h5L)
var o6L=_mz(z,'b',['bind:_init',17,'color',1,'name',2],[],eXL,tWL,gg)
_(c4L,o6L)
_(f3L,c4L)
_(o2L,f3L)
}
else if(_oz(z,20,eXL,tWL,gg)){o2L.wxVkey=2
var c7L=_mz(z,'d',['bind:_init',21,'bind:confirm',1,'bind:date-click',2,'data-t',3,'index',4,'message',5,'value',6],[],eXL,tWL,gg)
_(o2L,c7L)
}
else if(_oz(z,28,eXL,tWL,gg)){o2L.wxVkey=3
var o8L=_mz(z,'c',['alwaysEmbed',29,'bind:_init',1,'bind:blur',2,'bind:input',3,'border',4,'center',5,'class',6,'data-t',7,'label',8,'maxlength',9,'placeholder',10,'required',11,'type',12,'value',13],[],eXL,tWL,gg)
_(o2L,o8L)
}
else{o2L.wxVkey=4
var l9L=_mz(z,'c',['alwaysEmbed',44,'bind:_init',1,'bind:blur',2,'bind:input',3,'center',4,'data-t',5,'label',6,'maxlength',7,'placeholder',8,'required',9,'type',10,'value',11],[],eXL,tWL,gg)
_(o2L,l9L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
o2L.wxXCkey=3
o2L.wxXCkey=3
o2L.wxXCkey=3
_(bYL,x1L)
return bYL
}
lUL.wxXCkey=4
_2z(z,3,aVL,e,s,gg,lUL,'message','index','name')
}
oTL.wxXCkey=1
oTL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'] = [$gwx63_XC_58, './packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'] = $gwx63_XC_58( './packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuMessage";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuMessage.js";define("packages/goods-core/@y/gc/components/sku/components/SkuMessage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QDSz",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{QDSz:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),r=s("AGZf"),l=s("NHEX"),u=s.n(l),m=s("882d"),o=s("kFjl"),n={id_no:"请填写身份证号",text:"请填写留言",tel:"请填写数字",email:"请填写邮箱",date:"请选择日期",time:"请选择时间",textarea:"请填写留言",mobile:"请填写手机号"},g={id_no:"idcard",email:"text",tel:"digit",mobile:"digit"},h={props:{opt:Object,skuId:Number},data(){return{messageValues:this.resetMessageValues()}},computed:{messageList(){var{messages:e}=this.opt;return e.map(e=>Object(a.a)({},e,{placeholder:this.getPlaceholder(e),type:this.getType(e),formatter:this.getFormatter(e),required:+e.required}))}},watch:{"opt.messages"(){this.messageValues=this.resetMessageValues()},skuId(e,t){e!==t&&(this.messageValues=this.resetMessageValues())},messageValues(){this.onMessage()}},methods:{onWebInput(e,t){this.onInput(e,{detail:{value:t.value}})},onInput(e,t){var{detail:{value:s}}=t,{formatter:a}=this.messageList[e],i=a(s);this.$set(this.messageValues,e,{value:i})},onDateTimerPicker(e,t){this.onInput(e,t),this.$emit("blur")},onChoose(e){var{value:t}=this.messageValues[e];t?this.$set(this.messageValues,e,{value:""}):Object(m.b)({sourceType:["camera","album"],sizeType:["compressed"],count:1}).then(t=>{var s=t.tempFilePaths[0];Object(o.a)({file:s,imgFile:t.tempFiles[0],success:t=>{this.$set(this.messageValues,e,{value:t.attachment_url}),this.$emit("blur")},fail:e=>{Object(r.a)({message:e.msg||"图片上传失败",zIndex:99999})}})})},onDateTimeClick(e){this.$emit("date-click",e)},onInputBlur(){this.onMessage(),this.$emit("blur")},onMessage(){this.$emit("change",this.messageValues)},resetMessageValues(){var{messageConfig:e,messages:t}=this.opt,s=u()(e,"initialMessages",{});return(t||[]).map(e=>({value:s[e.name]||""}))},getPlaceholder(e){var t=1==+e.multiple?"textarea":e.type,s=u()(this.opt.messageConfig,"placeholderMap",{});return e.placeholder||s[t]||n[t]},getType:e=>1==+e.multiple?"qq"===i.default.getEnv()?"text":"textarea":g[e.type]?g[e.type]:e.datetime>0?"datetime":e.type,getFormatter:e=>"mobile"===e.type||"tel"===e.type?function(e){return e.replace(/[^\d.]/g,"")}:function(e){return e}}};t.default=i.default.component(h)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuMessage.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuMessage.js");$gwx63_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_59 || [];
function gz$gwx63_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([3,'c5ce7d'])
Z([3,'c9a3ae'])
Z([[6],[[7],[3,'opt']],[3,'pricePrefix']])
Z([[6],[[7],[3,'opt']],[3,'priceSymbol']])
Z([[6],[[7],[3,'umpTags']],[3,'length']])
Z([3,'_tic'])
Z([1,true])
Z([[7],[3,'umpTags']])
Z([[6],[[7],[3,'normalTags']],[3,'length']])
Z(z[6])
Z([[7],[3,'customTagStyle']])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z([[7],[3,'normalTags']])
Z([[6],[[7],[3,'opt']],[3,'oldPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_59=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_59_1()
var tAM=_n('view')
_rz(z,tAM,'class',0,e,s,gg)
var oDM=_n('view')
_rz(z,oDM,'class',1,e,s,gg)
var oFM=_n('view')
_rz(z,oFM,'class',2,e,s,gg)
var fGM=_v()
_(oFM,fGM)
if(_oz(z,3,e,s,gg)){fGM.wxVkey=1
}
var cHM=_v()
_(oFM,cHM)
if(_oz(z,4,e,s,gg)){cHM.wxVkey=1
}
fGM.wxXCkey=1
cHM.wxXCkey=1
_(oDM,oFM)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,5,e,s,gg)){xEM.wxVkey=1
var hIM=_mz(z,'a',['bind:_init',6,'round',1,'tags',2],[],e,s,gg)
_(xEM,hIM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
_(tAM,oDM)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,9,e,s,gg)){eBM.wxVkey=1
var oJM=_mz(z,'a',['bind:_init',10,'customTagStyle',1,'plain',2,'tags',3],[],e,s,gg)
_(eBM,oJM)
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,14,e,s,gg)){bCM.wxVkey=1
}
eBM.wxXCkey=1
eBM.wxXCkey=3
bCM.wxXCkey=1
_(r,tAM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'] = [$gwx63_XC_59, './packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'] = $gwx63_XC_59( './packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuPrice";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuPrice.js";define("packages/goods-core/@y/gc/components/sku/components/SkuPrice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("a5+B",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"a5+B":function(t,e,r){r.r(e);var a=r("8idp"),s={props:{opt:Object,themeTag:{type:Object,default:()=>({plain:!1})},customOldPriceStyle:String,customTagStyle:String},externalClasses:["custom-class"],computed:{priceSmall(){var{price:t=""}=this.opt,e=((null==t?void 0:t.split("."))||[""])[0].length;return e>5?"sku__price-num-size-"+e:""},umpTags(){var{tags:t}=this.opt;return t?Object(a.a)(t.filter(t=>t.containerStyle)):[]},normalTags(){var{tags:t}=this.opt;return t?Object(a.a)(t.filter(t=>!t.containerStyle)):[]}},ud:!0},i=r("9ZMt");e.default=i.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuPrice.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuPrice.js");$gwx63_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_60 || [];
function gz$gwx63_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuRowClass']])
Z([[6],[[7],[3,'skuRow']],[3,'isMultiple']])
Z([a,[1,'c2210f'],[3,' '],[[2,'?:'],[[7],[3,'isScroll']],[1,'c4ce20'],[1,'']]])
Z([3,'scroll'])
Z(z[3])
Z([[7],[3,'isScroll']])
Z([3,'_p'])
Z([3,'c8baf2'])
Z([[8],'scroll',[[8],'en',[1,'onScroll']]])
Z([1,true])
Z([[7],[3,'showIndicator']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_60=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_60_1()
var oLM=_n('view')
_rz(z,oLM,'class',0,e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,1,e,s,gg)){lMM.wxVkey=1
}
var tOM=_mz(z,'view',['class',2,'data-ref',1,'id',2],[],e,s,gg)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,5,e,s,gg)){ePM.wxVkey=1
var bQM=_mz(z,'scroll-view',['bind:scroll',6,'class',1,'data-t',2,'scrollX',3],[],e,s,gg)
var oRM=_n('slot')
_(bQM,oRM)
_(ePM,bQM)
}
else{ePM.wxVkey=2
var xSM=_n('slot')
_(ePM,xSM)
}
ePM.wxXCkey=1
_(oLM,tOM)
var aNM=_v()
_(oLM,aNM)
if(_oz(z,10,e,s,gg)){aNM.wxVkey=1
}
lMM.wxXCkey=1
aNM.wxXCkey=1
_(r,oLM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'] = [$gwx63_XC_60, './packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'] = $gwx63_XC_60( './packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuRow";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuRow.js";define("packages/goods-core/@y/gc/components/sku/components/SkuRow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HPPE",Object.assign({},require("~/v.js").modules,{HPPE:function(s,r,t){t.r(r);var o=t("aOlM"),e={props:{skuRow:Object,isFirst:Boolean,isLast:Boolean},data:()=>({progress:0}),computed:{skuRowClass(){return"sku-row "+(this.isFirst?"is-first":"")+" "+(this.isLast?"is-last":"")},isScroll(){var{largeImageMode:s}=this.skuRow;return s},showIndicator(){var{v:s=[]}=this.skuRow;return this.isScroll&&s.length>6},width(){if(this.isScroll){var{topLength:s}=this.skuRow;return 116*s-4+"px;"}return"auto;"},indicatorStyle(){return this.showIndicator?"transform: translate3d("+25*this.progress+"px, 0, 0)":""}},methods:{onScroll(s){if(this.showIndicator){var{scrollLeft:r,scrollWidth:t}=s.detail||s.target;this.progress=r/(t-342),Object(o.a)(this.setProgress,30)(r,t)}},setProgress(s,r){this.progress=s/(r-342)}},ud:!0},i=t("9ZMt");r.default=i.default.component(e)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuRow.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuRow.js");$gwx63_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_61 || [];
function gz$gwx63_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([a,[3,'c9b579 '],[[2,'?:'],[[7],[3,'choosed']],[1,'e4d82'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'choosable']]],[1,'c15074'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'largeImageMode']],[1,'c93382'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'itemPrice']],[1,'c9b579--show-price'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'multiSkuDecision']],[3,'skuDifferentialPrice']],[1,'fff31'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'skuValue']],[3,'isHot']],[[6],[[7],[3,'skuValue']],[3,'isStockHot']]],[1,'c443b4'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'multiSkuDecision']],[3,'skuDifferentialPrice']],[[7],[3,'showImage']]],[1,'c9ff7e'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onSelect']]])
Z([[7],[3,'lastStyle']])
Z([[7],[3,'showImage']])
Z([[7],[3,'itemPrice']])
Z([[7],[3,'largeImageMode']])
Z([[7],[3,'hotLabel']])
Z([[7],[3,'stockLabel']])
Z([[7],[3,'showSoldOutTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_61=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_61_1()
var fUM=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var cVM=_v()
_(fUM,cVM)
if(_oz(z,4,e,s,gg)){cVM.wxVkey=1
}
var hWM=_v()
_(fUM,hWM)
if(_oz(z,5,e,s,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(fUM,oXM)
if(_oz(z,6,e,s,gg)){oXM.wxVkey=1
}
var cYM=_v()
_(fUM,cYM)
if(_oz(z,7,e,s,gg)){cYM.wxVkey=1
}
var oZM=_v()
_(fUM,oZM)
if(_oz(z,8,e,s,gg)){oZM.wxVkey=1
}
var l1M=_v()
_(fUM,l1M)
if(_oz(z,9,e,s,gg)){l1M.wxVkey=1
}
cVM.wxXCkey=1
hWM.wxXCkey=1
oXM.wxXCkey=1
cYM.wxXCkey=1
oZM.wxXCkey=1
l1M.wxXCkey=1
_(r,fUM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'] = [$gwx63_XC_61, './packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'] = $gwx63_XC_61( './packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuRowItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js";define("packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vl5V",Object.assign({},require("~/v.js").modules,{TtQZ:function(e,t,u){u.d(t,"g",function(){return l}),u.d(t,"e",function(){return a}),u.d(t,"d",function(){return n}),u.d(t,"h",function(){return o}),u.d(t,"b",function(){return h}),u.d(t,"c",function(){return d}),u.d(t,"f",function(){return k}),u.d(t,"a",function(){return c});var i=u("Fcif"),s=u("xers"),r=u.n(s);function l(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var a=(e,t)=>e.find(e=>function(e,t){for(var{keys:u,values:i}=t,s=0;s<u.length;s++){if(+e[u[s]]!=+i[s])return!1}return!0}(e,t))||null,n=(e,t)=>{var{keys:u,values:i}=t;return u.reduce((t,u,s)=>{if(""!==i[u]){var r=e.find(e=>e.kS===u);if(r&&r.v){var l=r.v.find(e=>e.id===+i[s]);l&&(l.skuKeyStr=r.kS,t.push(l))}}return t},[])},o=(e,t,u)=>{if(0===e.length)return!1;var{key:s,valueId:r}=u,l=Object(i.a)({},t,{[s]:r}),a=Object.keys(l).filter(e=>""!==l[e]),n=e.filter(e=>a.every(t=>String(l[t])===String(e[t]))),o=n.reduce((e,t)=>e+=t.stockNum,0),h=n.some(e=>!0!==e.customDisableSell);return o>0&&h},h=(e,t)=>((null==e?void 0:e.keys)||[]).map((u,i)=>{var s=t.find(e=>e.kS===u),r=s.v.find(t=>t.id===e.values[i]);return{k_s:u,k:s.k,k_id:s.kId,v:null==r?void 0:r.name,v_id:null==r?void 0:r.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function k(e){var{sku:t,selectedSkuEntries:u}=e,{noneSku:i,tree:s}=t;return!(!i&&!((e,t)=>{var u=t.values.filter(Boolean);return e.length===u.length})(s,u))}function c(e,t,u){if(void 0===t&&(t={}),u&&!r()(u))return u;var i={};return e.tree.forEach(u=>{for(var s=u.kS,r=0,l=0;l<u.v.length;l++){var a=u.v[l].id;if(o(e.list,i,{key:s,valueId:a})&&(i[s]=a,r+=1),r>1){i[s]=t[s]||"",t[s]||delete i[s];break}}}),i}},vl5V:function(e,t,u){u.r(t);var i=u("Fcif"),s=u("KEq0"),r=u.n(s),l=u("TtQZ"),a=u("lCVF"),n=u.n(a),o=u("9ZMt"),h=u("Nvad"),d={props:{updateTime:Number,skuValue:{type:Object,default:()=>({})},skuKeyStr:String,largeImageMode:Boolean,index:Number,topLength:Number,disableSoldoutSku:{type:Boolean,default:!0},theme:Object,multiSkuDecision:{type:Object,default:()=>({})},selectedSku:{type:Object,default:()=>({})},price:{type:Number,default:0},labelData:{type:Object,default:()=>({})}},logicData(){return{skuList:this.getSkuList()}},computed:{showSoldOutTag(){return!(!this.skuList.length||!1!==this.disableSoldoutSku)&&!Object(l.h)(this.skuList,this.selectedSku,{key:this.skuKeyStr,valueId:this.skuValue.id})},choosable(){return!1===this.disableSoldoutSku||0!==this.skuList.length&&Object(l.h)(this.skuList,this.selectedSku,{key:this.skuKeyStr,valueId:this.skuValue.id})},lastStyle(){return this.largeImageMode&&(this.index+1)%this.topLength==0?"margin-right: 0px;":""},showImage(){return this.skuImage&&!this.skuValue.defaultSkuImg},skuImage(){return this.skuValue.imgUrl?r()(this.skuValue.imgUrl,"small"):""},choosed(){return this.skuValue.id===+this.selectedSku[this.skuKeyStr]},hotLabel(){var{hotSku:e}=this.multiSkuDecision,t=this.labelData.hotRow===this.skuKeyStr;return this.choosable&&t&&this.skuValue.id===e[this.skuKeyStr]},stockLabel(){var{showStockLabel:e,finalRow:t}=this.labelData,{stockHotSku:u}=this.multiSkuDecision,i=e&&t===this.skuKeyStr;return this.choosable&&i&&this.skuValue.id===u[this.skuKeyStr]},itemPrice(){var{finalRow:e,showPriceLabel:t}=this.labelData;return e===this.skuKeyStr&&t&&this.choosable?Object(h.b)(n()(this.price||0)):""}},watch:{updateTime(){this.skuList=this.getSkuList()}},methods:{onSelect(){if(this.choosable){var e=Object(i.a)({},this.skuValue,{skuKeyStr:this.skuKeyStr});this.$emit("select",e)}},onPreview(){this.$emit("preview",{type:"row-item",id:this.skuValue.id})},getSkuList:()=>o.default.getGlobal("_goodsCommonSkuList")||[]},ud:!0};t.default=o.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js");$gwx63_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_62 || [];
function gz$gwx63_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'opt']],[3,'tree']],[3,'length']])
Z([3,'index'])
Z([3,'skuTreeItem'])
Z([[6],[[7],[3,'opt']],[3,'tree']])
Z(z[1])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'opt']],[3,'tree']],[3,'length']],[1,1]]])
Z([[7],[3,'skuTreeItem']])
Z([3,'i'])
Z([3,'skuValue'])
Z([[6],[[7],[3,'skuTreeItem']],[3,'v']])
Z([3,'id'])
Z(z[5])
Z([3,'_p'])
Z(z[14])
Z([[9],[[8],'preview',[[8],'en',[1,'onPreview']]],[[8],'select',[[8],'en',[1,'onSelect']]]])
Z([[6],[[7],[3,'opt']],[3,'disableSoldoutSku']])
Z([[7],[3,'i']])
Z([[7],[3,'labelData']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'largeImageMode']])
Z([[6],[[7],[3,'opt']],[3,'multiSkuDecision']])
Z([[6],[[7],[3,'priceMap']],[[6],[[7],[3,'skuValue']],[3,'id']]])
Z([[7],[3,'selected']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'kS']])
Z([[7],[3,'skuValue']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'topLength']])
Z([[7],[3,'updateTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_62=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_62_1()
var t3M=_v()
_(r,t3M)
if(_oz(z,0,e,s,gg)){t3M.wxVkey=1
var e4M=_v()
_(t3M,e4M)
var b5M=function(x7M,o6M,o8M,gg){
var c0M=_mz(z,'a',['bind:_init',5,'isFirst',1,'isLast',2,'skuRow',3],[],x7M,o6M,gg)
var hAN=_v()
_(c0M,hAN)
var oBN=function(oDN,cCN,lEN,gg){
var tGN=_mz(z,'b',['bind:_init',13,'bind:preview',1,'bind:select',2,'data-t',3,'disableSoldoutSku',4,'index',5,'labelData',6,'largeImageMode',7,'multiSkuDecision',8,'price',9,'selectedSku',10,'skuKeyStr',11,'skuValue',12,'topLength',13,'updateTime',14],[],oDN,cCN,gg)
_(lEN,tGN)
return lEN
}
hAN.wxXCkey=4
_2z(z,11,oBN,x7M,o6M,gg,hAN,'skuValue','i','id')
_(o8M,c0M)
return o8M
}
e4M.wxXCkey=4
_2z(z,3,b5M,e,s,gg,e4M,'skuTreeItem','index','index')
}
t3M.wxXCkey=1
t3M.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'] = [$gwx63_XC_62, './packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'] = $gwx63_XC_62( './packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuRowWrap";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js";define("packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("KhsG",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"6us3":function(e,t,i){i.d(t,"a",function(){return r}),i.d(t,"b",function(){return u});var n=i("Fcif");function r(e){return(e||[]).map(e=>{var t,{v:i}=e;if(e.largeImageMode){var r=[],u=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?r:u).push(e)}),i=[...r,...u],t=r.length}return Object(n.a)({},e,{v:i,topLength:t})})}function u(e,t){var i=function(e){var t=[],i=function(e){var{v:i,kS:r,kId:u}=e;i&&i.forEach(e=>{(e.previewImgUrl||e.imgUrl)&&t.push(Object(n.a)({},e,{ks:r,kId:u}))})};for(var r of e)i(r);return t}(e.tree);return{imageList:i,imageUrls:i.map(e=>e.defaultSkuImg?t.picture+"#"+e.id:e.imgUrl)}}},KhsG:function(e,t,i){i.r(t);var n=i("Fcif"),r=i("+I+c"),u=i("Tr24"),s=i("gLTC"),c=i("/ko+"),o=i("xers"),a=i.n(o),l=i("9ZMt"),d=["noUpdate","priceMap"],k={props:{opt:Object,selected:Object},data:()=>({labelData:{finalRow:"",hotRow:"",showPriceLabel:!1,showStockLabel:!1},priceMap:{},updateTime:Date.now()}),watch:{selected(){this.resolveSkuLabel(!1)},"opt.skuList":{handler(){this.updateTime=Date.now()},deep:!0}},created(){this.resolveSkuLabel(!0)},methods:{isInitShowPrice(){var{tree:e,multiSkuDecision:t={}}=this.opt;return(null==t?void 0:t.skuDifferentialPrice)&&(null==e?void 0:e.length)<3&&Object(u.b)(e,t)},onSelect(e){var t;this.selectValue=e,this.$emit("select",e);var{tree:i}=this.opt;null!=(t=i.find(t=>t.kS===e.skuKeyStr))&&t.isShowPrice&&Object(s.c)({is_default:this.isInitShowPrice()?0:1,show_floor:e.skuKeyStr,sku_type:this.opt.skuScene})},onPreview(e){this.$emit("preview",e)},resolveSkuLabel(e){var{multiSkuDecision:t}=this.opt;if(!a()(t)){var i=e?c.a:c.b,{activityType:u,tree:s,skuList:o,isShowOldPrice:l,scene:k,skuScene:v}=this.opt,f=i({activityType:u,multiSkuDecision:t,tree:s,list:o,isShowOldPrice:l,selected:this.selected,selectValue:this.selectValue,lastData:this.labelData,isInit:e,skuScene:v}),{noUpdate:m,priceMap:h}=f,S=Object(r.a)(f,d);m||(this.labelData=Object(n.a)({},this.labelData,S),this.priceMap=h)}}},ud:!0};t.default=l.default.component(k)},Tr24:function(e,t,i){i.d(t,"b",function(){return r}),i.d(t,"a",function(){return u});i("Fcif"),i("gLTC"),i("lCVF");var n=i("6us3");var r=(e,t)=>{var i=null==e?void 0:e.length,{s1NoAffectPrice:n,s2NoAffectPrice:r}=t;return 1===i?!n:2===i?n&&!r||!n&&r:void 0};function u(e){var{tree:t=[],multiSkuDecision:i,skuScene:r}=e;return Object(n.a)(t)}},TtQZ:function(e,t,i){i.d(t,"g",function(){return s}),i.d(t,"e",function(){return c}),i.d(t,"d",function(){return o}),i.d(t,"h",function(){return a}),i.d(t,"b",function(){return l}),i.d(t,"c",function(){return d}),i.d(t,"f",function(){return k}),i.d(t,"a",function(){return v});var n=i("Fcif"),r=i("xers"),u=i.n(r);function s(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var c=(e,t)=>e.find(e=>function(e,t){for(var{keys:i,values:n}=t,r=0;r<i.length;r++){if(+e[i[r]]!=+n[r])return!1}return!0}(e,t))||null,o=(e,t)=>{var{keys:i,values:n}=t;return i.reduce((t,i,r)=>{if(""!==n[i]){var u=e.find(e=>e.kS===i);if(u&&u.v){var s=u.v.find(e=>e.id===+n[r]);s&&(s.skuKeyStr=u.kS,t.push(s))}}return t},[])},a=(e,t,i)=>{if(0===e.length)return!1;var{key:r,valueId:u}=i,s=Object(n.a)({},t,{[r]:u}),c=Object.keys(s).filter(e=>""!==s[e]),o=e.filter(e=>c.every(t=>String(s[t])===String(e[t]))),a=o.reduce((e,t)=>e+=t.stockNum,0),l=o.some(e=>!0!==e.customDisableSell);return a>0&&l},l=(e,t)=>((null==e?void 0:e.keys)||[]).map((i,n)=>{var r=t.find(e=>e.kS===i),u=r.v.find(t=>t.id===e.values[n]);return{k_s:i,k:r.k,k_id:r.kId,v:null==u?void 0:u.name,v_id:null==u?void 0:u.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function k(e){var{sku:t,selectedSkuEntries:i}=e,{noneSku:n,tree:r}=t;return!(!n&&!((e,t)=>{var i=t.values.filter(Boolean);return e.length===i.length})(r,i))}function v(e,t,i){if(void 0===t&&(t={}),i&&!u()(i))return i;var n={};return e.tree.forEach(i=>{for(var r=i.kS,u=0,s=0;s<i.v.length;s++){var c=i.v[s].id;if(a(e.list,n,{key:r,valueId:c})&&(n[r]=c,u+=1),u>1){n[r]=t[r]||"",t[r]||delete n[r];break}}}),n}},gLTC:function(e,t,i){i.d(t,"e",function(){return l}),i.d(t,"c",function(){return d}),i.d(t,"f",function(){return k}),i.d(t,"d",function(){return v}),i.d(t,"b",function(){return f}),i.d(t,"a",function(){return m});var n=i("Fcif"),r=i("ONqW"),u=i("tS13"),s=i("gBZH"),c=i("Tr24"),o=i("TtQZ"),a=Object(r.a)();function l(e){a.log({et:"view",ei:"show_price",en:"价格标签曝光",params:Object(n.a)({},e,{component:"sku"})})}function d(e){a.log({et:"click",ei:"click_price",en:"价格标签点击",params:Object(n.a)({},e,{component:"sku"})})}function k(e,t){a.log({et:"view",ei:"show_low_stock",en:"库存紧张标签曝光",params:Object(n.a)({},e,{sku_type:t,component:"sku"})})}function v(e,t,i,r,u){var s,{id:c,title:o}=i,{selectedSkuValues:l,skuTree:d}=u,k={num:t,goods_id:c,goods_name:o,sku_id:r,sku_name:(l||[]).map(e=>{var t=d.find(t=>t.v.some(t=>t.id===e.id));return{k:t.k,k_id:t.kId,k_s:t.kS,v:e.name,v_id:e.id}})};e<t?(s=k,a.log({et:"click",ei:"goods_detail_increase_goods_num",en:"商详增加商品数量",params:Object(n.a)({},s)})):e>t&&function(e){a.log({et:"click",ei:"goods_detail_decrease_goods_num",en:"商详减少商品数量",params:Object(n.a)({},e)})}(k)}function f(e,t){var{sku:i,goods:r,multiSkuDecision:l,selectedSkuComb:d,skuTree:k,selectedNum:v,selectedSkuEntries:f,event:m}=t,h=function(e,t,i){var{multiSkuDecision:r,selectedSkuComb:u,skuTree:s,selectedNum:a,selectedSkuEntries:l,event:d}=i,k={goods_id:null==t?void 0:t.id,goods_name:null==t?void 0:t.title,goods_num:a,sku_id:(null==u?void 0:u.id)||(null==u?void 0:u.skuId)||"",sku_name:[],activity_name:d.activityName};if(e.noneSku)return k;var{hotSku:v,stockHotSku:f,skuDifferentialPrice:m}=r,h=2,S=2,b=2;if(v)h=+v.s1==+(null==u?void 0:u.s1)?0:1;else if(f){var p,g=null==(p=s[s.length-1])?void 0:p.kS;S=+f[g]==+(null==u?void 0:u[g])?0:1}return m&&(Object(c.b)(s,r)?b=0:s.find(e=>e.isShowPrice)&&(b=1)),Object(n.a)({},k,{isshow_hot:h,isshow_low:S,is_show:b,sku_name:Object(o.b)(l,s)})}(i,r,{multiSkuDecision:l,selectedSkuComb:d,skuTree:k,selectedNum:v,selectedSkuEntries:f,event:m}),{skuScene:S,auth:b}=e;if(S&&h){var p,g={et:"click",params:Object(n.a)({},h,{component:"sku"})};S===u.c.BUY?g=Object(n.a)({},g,{ei:"click_order",en:"点击确认下单"}):S===u.c.ADD_CART&&(g=Object(n.a)({},g,{ei:"click_add",en:"点击确认加购"})),a.log(g),b&&b.authScene===s.a.POINTS_BUY&&(p=h,a.log({et:"click",ei:"exchange_goods_by_score",en:"积分兑换商品",params:Object(n.a)({},p)}))}}function m(e){a.log({et:"custom",ei:"birthday_relation_net_msg",en:"生日关系网祝福语",params:Object(n.a)({},e)})}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js");$gwx63_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_63 || [];
function gz$gwx63_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c57e12 custom-class'])
Z([[6],[[7],[3,'opt']],[3,'showTitle']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z([3,'c26776'])
Z([[9],[[8],'overlimit',[[8],'en',[1,'onOverLimit']]],[[8],'change',[[8],'en',[1,'onChange']]]])
Z([[6],[[7],[3,'opt']],[3,'disableStepperInput']])
Z([[6],[[7],[3,'opt']],[3,'disabled']])
Z([3,'c3bb69'])
Z([1,true])
Z([[6],[[7],[3,'opt']],[3,'stepperLimit']])
Z([[6],[[7],[3,'opt']],[3,'stepperMinLimit']])
Z([3,'c19d9e'])
Z([3,'c2f21e'])
Z([3,'small'])
Z([[6],[[7],[3,'opt']],[3,'selectedNum']])
Z([[6],[[7],[3,'opt']],[3,'showQuotaText']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_63=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_63_1()
var bIN=_n('view')
_rz(z,bIN,'class',0,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,1,e,s,gg)){oJN.wxVkey=1
}
var oLN=_mz(z,'a',['bind:_init',2,'bind:change',1,'bind:overlimit',2,'class',3,'data-t',4,'disableInput',5,'disabled',6,'inputClass',7,'integer',8,'max',9,'min',10,'minusClass',11,'plusClass',12,'size',13,'value',14],[],e,s,gg)
_(bIN,oLN)
var xKN=_v()
_(bIN,xKN)
if(_oz(z,17,e,s,gg)){xKN.wxVkey=1
}
oJN.wxXCkey=1
xKN.wxXCkey=1
_(r,bIN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'] = [$gwx63_XC_63, './packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'] = $gwx63_XC_63( './packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuStepper";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuStepper.js";define("packages/goods-core/@y/gc/components/sku/components/SkuStepper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("U32u",Object.assign({},require("~/v.js").modules,{U32u:function(t,e,r){r.r(e);var i=r("Fcif"),u=r("AGZf"),n=r("cJj0"),a=r("dKdR"),o={externalClasses:["custom-class"],props:{opt:Object,customStyle:String},methods:{getStepperValid(t){var{startSaleNum:e,quota:r,quotaUsed:u,limitType:o,customOverLimit:s}=this.opt;if(s)return Object(a.a)(Object(i.a)({},this.opt,{action:t}));if("minus"===t)return e>1?e+"件起售":"至少选择一件";if("plus"===t){var c=u>0?"，你已购买"+u+"件":"";n.b.QUOTA_LIMIT;return"库存不足"}},onOverLimit(t){var e=this.getStepperValid(t);e&&(Object(u.a)({message:e,zIndex:99999}),this.$emit("over-limit",{validate:!1,errorMsg:e}))},onChange(t){var e=parseInt(t,10),{stepperMinLimit:r,stepperLimit:i}=this.opt;e<r||r>i?e=r:e>i&&(e=i),this.$emit("change",e)}},ud:!0},s=r("9ZMt");e.default=s.default.component(o)},cJj0:function(t,e,r){r.d(e,"b",function(){return i}),r.d(e,"a",function(){return u});var i={QUOTA_LIMIT:0,STOCK_LIMIT:1},u="display: block; width: 100%;"},dKdR:function(t,e,r){var i,u;r.d(e,"b",function(){return s}),r.d(e,"a",function(){return c}),function(t){t[t.forever=0]="forever",t[t.days=1]="days",t[t.weeks=2]="weeks",t[t.months=3]="months",t[t.order=4]="order"}(i||(i={})),function(t){t[t.quotaLimit=0]="quotaLimit",t[t.stockLimit=1]="stockLimit"}(u||(u={}));var n={0:"",1:"每天",2:"每周",3:"每月",4:"每单"};function a(t){var{buyWayText:e="购买"}=t;return e&&"string"==typeof e?[e.slice(0,1),e]:["购","购买"]}function o(t){var{singleQuota:e=-1}=t;return e&&e>0?e:-1}function s(t){var{quota:e=0,quotaUsed:r=0,quotaCycle:i=0,quotaUnit:u="件",startSaleNum:s=1,hideQuotaText:c=!1}=t,d=[];s>1&&d.push(""+s+u+"起售");var f=o(t),[m]=a(t),p=!c&&n[i]?n[i]:"";return f>0&&e-r>=f?d.push("一次限"+m+f+u):e>0&&d.push(p+"限"+m+e+u),d.join("，")}function c(t){var{quota:e=0,quotaUsed:r=0,quotaCycle:u=0,quotaUnit:s="件",startSaleNum:c=1,hideQuotaText:d=!1,limitType:f,action:m}=t;if("minus"===m)return c>1?"该商品"+c+s+"起售哦":"至少选择一"+s+"商品";var p=o(t),[l,v]=a(t),h=!d&&n[u]||"";if("plus"===m){if(0===f){if(p>0&&e-r>=p)return"一次最多能"+v+p+s;var q="该商品"+(u===i.order?"":"每人")+h+"限"+l+e+s;return r>0&&(q+="，\n你之前已"+v+"了"+r+s+"。"),q}return"该商品库存不足"}return""}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuStepper.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuStepper.js");$gwx63_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_64 || [];
function gz$gwx63_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'opt']],[3,'hideStock']]])
Z([[6],[[7],[3,'opt']],[3,'selectedText']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_64=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_64_1()
var cNN=_n('view')
var hON=_v()
_(cNN,hON)
if(_oz(z,0,e,s,gg)){hON.wxVkey=1
}
var oPN=_v()
_(cNN,oPN)
if(_oz(z,1,e,s,gg)){oPN.wxVkey=1
}
hON.wxXCkey=1
oPN.wxXCkey=1
_(r,cNN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'] = [$gwx63_XC_64, './packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'] = $gwx63_XC_64( './packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuStock";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuStock.js";define("packages/goods-core/@y/gc/components/sku/components/SkuStock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("KZ0r",Object.assign({},require("~/v.js").modules,{KZ0r:function(r,e,t){t.r(e);var u={props:{opt:Object},ud:!0},s=t("9ZMt");e.default=s.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuStock.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuStock.js");$gwx63_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_65 || [];
function gz$gwx63_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'tag'])
Z([[7],[3,'tags']])
Z(z[0])
Z([3,'_tic'])
Z([3,'c70c8'])
Z([[7],[3,'plain']])
Z(z[6])
Z([[7],[3,'round']])
Z([[7],[3,'customTagStyle']])
Z([3,'e5a59'])
Z([[6],[[7],[3,'tag']],[3,'containerStyle']])
Z([[6],[[7],[3,'tag']],[3,'preText']])
Z([[6],[[7],[3,'tag']],[3,'text']])
Z([[6],[[7],[3,'tag']],[3,'sufText']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_65=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_65_1()
var oRN=_v()
_(r,oRN)
var lSN=function(tUN,aTN,eVN,gg){
var oXN=_mz(z,'a',['bind:_init',4,'customClass',1,'hairline',2,'plain',3,'round',4,'style',5],[],tUN,aTN,gg)
var xYN=_mz(z,'view',['class',10,'style',1],[],tUN,aTN,gg)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,12,tUN,aTN,gg)){oZN.wxVkey=1
}
var f1N=_v()
_(xYN,f1N)
if(_oz(z,13,tUN,aTN,gg)){f1N.wxVkey=1
}
var c2N=_v()
_(xYN,c2N)
if(_oz(z,14,tUN,aTN,gg)){c2N.wxVkey=1
}
oZN.wxXCkey=1
f1N.wxXCkey=1
c2N.wxXCkey=1
_(oXN,xYN)
_(eVN,oXN)
return eVN
}
oRN.wxXCkey=4
_2z(z,2,lSN,e,s,gg,oRN,'tag','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'] = [$gwx63_XC_65, './packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'] = $gwx63_XC_65( './packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/SkuTag";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/SkuTag.js";define("packages/goods-core/@y/gc/components/sku/components/SkuTag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("05kt",Object.assign({},require("~/v.js").modules,{"05kt":function(t,e,r){r.r(e);var a={props:{tags:{type:Array,default:()=>[]},round:{type:Boolean,default:!1},plain:{type:Boolean,default:!1},customTagStyle:String},ud:!0},u=r("9ZMt");e.default=u.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/SkuTag.js'});require("packages/goods-core/@y/gc/components/sku/components/SkuTag.js");$gwx63_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_66 || [];
function gz$gwx63_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_66=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_66_1()
var o4N=_v()
_(r,o4N)
if(_oz(z,0,e,s,gg)){o4N.wxVkey=1
}
o4N.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'] = [$gwx63_XC_66, './packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'] = $gwx63_XC_66( './packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("rGq+",Object.assign({},require("~/v.js").modules,{"rGq+":function(o,t,i){i.r(t);var s=i("+66q"),u={props:{opt:Object},computed:{hasCouponTips(){var{couponSkuPrices:o=[]}=this.opt.couponTips;return o.length>0},showCoupon(){var o=!this.opt.skuId&&!this.opt.noneSku;return this.hasCouponTips&&!o},showNotEnoughCouponTip(){if(!(!this.opt.skuId&&!this.opt.noneSku)){var{type:o}=this.opt.currentActivity||{};if(o!==s.k.INSOURCING_FISSION)return!1;var{skuPrices:t,havingInSourcingCouponNum:i}=this.opt.currentActivity,u=t.find(o=>o.skuId===this.opt.skuId);if(u){var{needInSourcingCouponNum:n}=u;if(i<n*this.opt.skuNum)return n*this.opt.skuNum}}return!1},text(){if(this.hasCouponTips){var{skuId:o}=this.opt,{couponSkuPrices:t=[]}=this.opt.couponTips;if(this.opt.noneSku){var i=t[0].unitCopywriting.replace("折","");return t.length&&" "+t[0].useThresholdAndValueCopywriting+i+" "}if(o){var s,u=t.find(t=>t.skuId===o),n=null==u||null==(s=u.unitCopywriting)?void 0:s.replace("折","");return u&&" "+u.useThresholdAndValueCopywriting+n+"  "}return""}},show(){return this.showCoupon||this.showNotEnoughCouponTip}},watch:{showNotEnoughCouponTip(){this.setValidateMessage()},show(o){this.$emit("visible",o)}},methods:{setValidateMessage(){this.showNotEnoughCouponTip&&this.$emit("change",{name:"couponTips",priority:70,invalidMessage:{couponTips:"内购券不足，请分享活动或商品获取更多内购劵"}})}},ud:!0},n=i("9ZMt");t.default=n.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js");$gwx63_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_67 || [];
function gz$gwx63_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'dateData'])
Z([[7],[3,'renderDays']])
Z([3,'dateSkuId'])
Z([3,'_p'])
Z([a,[3,'af2a0 '],[[2,'?:'],[[2,'==='],[[7],[3,'activeId']],[[6],[[7],[3,'dateData']],[3,'id']]],[1,'c15c5c'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'dateData']],[3,'date']],[[2,'-'],[1,1]]],[1,'fac7f'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'dateData']],[3,'isEnable']]],[1,'de708'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onItemClick']],[[8],'args',[[4],[[5],[[5],[[7],[3,'dateData']]],[[7],[3,'index']]]]]]])
Z([[6],[[7],[3,'dateData']],[3,'header']])
Z([[6],[[7],[3,'dateData']],[3,'footer']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_67=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_67_1()
var o6N=_v()
_(r,o6N)
var l7N=function(t9N,a8N,e0N,gg){
var oBO=_mz(z,'view',['bind:tap',4,'class',1,'data-t',2],[],t9N,a8N,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,7,t9N,a8N,gg)){xCO.wxVkey=1
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,8,t9N,a8N,gg)){oDO.wxVkey=1
}
xCO.wxXCkey=1
oDO.wxXCkey=1
_(e0N,oBO)
return e0N
}
o6N.wxXCkey=2
_2z(z,2,l7N,e,s,gg,o6N,'dateData','index','dateSkuId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'] = [$gwx63_XC_67, './packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'] = $gwx63_XC_67( './packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QhJS",Object.assign({},require("~/v.js").modules,{QhJS:function(e,t,r){r.r(t);var a={props:{dates:{type:Object,default:()=>({})},activeMonth:{type:Object,default:()=>({})},activeId:{type:String,default:""}},data:()=>({week:["日","一","二","三","四","五","六"]}),computed:{renderDays(){var{year:e=0,month:t=0,days:r=[]}=this.dates,a=new Date(e,t,0).getDate();if(r.length!==a)throw new Error("传入的日期数据不对");var d=new Date(e+"/"+t+"/"+r[0].date);if("Invalid Date"===d.toString())throw new Error("传入的日期数据不能被格式化");for(var n=d.getDay(),i=[],s=0;s<n;s++)i.push({date:-1,id:-1});return i.concat(r)}},methods:{onItemClick(e,t){var r=this.renderDays.filter((e,r)=>r<t+4&&r>=t);this.$emit("select",{date:e,index:t,nearDateList:r})}},ud:!0},d=r("9ZMt");t.default=d.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js");$gwx63_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_68 || [];
function gz$gwx63_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'ecard']])
Z([3,'ecard-extra'])
Z([[7],[3,'showInstructions']])
Z([[6],[[6],[[7],[3,'opt']],[3,'ecard']],[3,'isPriceCalendar']])
Z([[6],[[7],[3,'selectedDate']],[3,'id']])
Z([[7],[3,'activeMonth']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[7])
Z([[7],[3,'calendarData']])
Z([[9],[[8],'selectMonth',[[8],'en',[1,'onMonthSelect']]],[[8],'selectDate',[[8],'en',[1,'onDateSelect']]]])
Z([[6],[[6],[[7],[3,'opt']],[3,'ecard']],[3,'itemPreOrderTimeStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_68=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_68_1()
var cFO=_v()
_(r,cFO)
if(_oz(z,0,e,s,gg)){cFO.wxVkey=1
var hGO=_n('view')
_rz(z,hGO,'class',1,e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,2,e,s,gg)){oHO.wxVkey=1
}
var cIO=_v()
_(hGO,cIO)
if(_oz(z,3,e,s,gg)){cIO.wxVkey=1
var oJO=_mz(z,'a',['activeDateId',4,'activeMonth',1,'bind:_init',2,'bind:select-date',3,'bind:select-month',4,'calendarData',5,'data-t',6,'itemPreOrderTimeStr',7],[],e,s,gg)
_(cIO,oJO)
}
oHO.wxXCkey=1
cIO.wxXCkey=1
cIO.wxXCkey=3
_(cFO,hGO)
}
cFO.wxXCkey=1
cFO.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'] = [$gwx63_XC_68, './packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'] = $gwx63_XC_68( './packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/ecard/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("zKK8",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{zKK8:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("AGZf"),c=a("US/N"),r=a("JijB"),n=a.n(r),d=a("jBaK"),h={props:{opt:Object},data(){var t=new Date;return{showInstructions:!1,skuExtraList:[],selectedDate:{},calendarData:{},activeMonth:{year:t.getFullYear(),name:t.getMonth()+1}}},logicData:()=>({requestData:{},cache:{}}),watch:{opt:{handler(){this.init()},immediate:!0},"opt.ecard.isPriceCalendar":{handler(){this.setPluginsData()},immediate:!0}},methods:{init(){var t,{showInstructions:e=!0,ecard:a}=this.opt;this.showInstructions=e&&(null==a||null==(t=a.instructions)?void 0:t.length),this.getDateList()},getDateList(){var t;if(null!=(t=this.opt.ecard)&&t.isPriceCalendar){var{stockDate:e,activityPrice:a,originPrice:i,nearDateList:s,stockNum:c}=this.selectedDate,{goodsId:r,alias:n,activityInfo:d,skuId:h,noneSku:l=!1,price:o,selectedSkuComb:u}=this.opt;(this.lastSelectedSkuComb&&!u||!this.lastSelectedSkuComb&&u||this.lastSelectedSkuComb&&u&&this.lastSelectedSkuComb.skuId!==u.skuId)&&Object.keys(this.selectedDate).length&&this.onDateSelect({}),this.lastSelectedSkuComb=u,l||u?(this.requestData={activityAlias:(null==d?void 0:d.activityAlias)||"",activityType:(null==d?void 0:d.activityType)||0,itemSkuId:h,alias:n,itemId:r},this.fetDateList()):this.fetMockDateList(o)}},fetMockDateList(t){this.calendarData=Object(d.c)(t,this.opt.ecard),this.isRequesting=!1},fetDateList(){var t;if(null!=(t=this.opt.ecard)&&t.isPriceCalendar&&!this.isRequesting){if(this.cache&&this.cache[this.requestData.itemSkuId])return Object(d.b)(this.cache[this.requestData.itemSkuId],this.opt.ecard),void(this.calendarData=this.cache[this.requestData.itemSkuId]);this.isRequesting=!0;var e=new Date;e.setMonth(e.getMonth()+4),e.setDate(0);var a=Object(i.a)({},this.requestData||{},{beginDate:n()(new Date,"YYYY-MM-DD"),endDate:n()(e,"YYYY-MM-DD"),kdtId:this.opt.kdtId});return Object(c.default)({path:"/wscshop/goods-api/list-date.json",methods:"GET",data:a}).then(t=>{this.isRequesting=!1,this.calendarData=Object(d.a)(t,this.opt.ecard),this.cache[this.requestData.itemSkuId]=this.calendarData}).catch(t=>{this.isRequesting=!1,Object(s.a)({message:t.msg,zIndex:99999})})}},onDateSelect(t){this.selectedDate=t,this.setPluginsData()},onMonthSelect(t){var{name:e,year:a}=t;this.activeMonth={name:+e,year:+a}},getValidteMessage(){return this.selectedDate.dateSkuId?{}:{ecard:"亲，请选择要购买的日期"}},setPluginsData(){var t,e;if(null!=(t=this.opt)&&null!=(e=t.ecard)&&e.isPriceCalendar){var a={ecard:null},i={price:-1},{stockNum:s,nearDateList:c,stockDate:r,dateSkuId:n,activityPrice:d,originPrice:h}=this.selectedDate;n&&(a.ecard={appointmentTime:r,dateSkuId:n,nearDateList:c,stockNum:s},i={price:d||h,oldPrice:h||this.opt.oldPrice,stockNum:s}),this.$emit("change",{name:"ecard",priority:40,pluginsResult:a,invalidMessage:this.getValidteMessage(),view:i})}}},ud:!0},l=a("9ZMt");e.default=l.default.component(h)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js");$gwx63_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_69 || [];
function gz$gwx63_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c5f091'])
Z([3,'_tic'])
Z([1,false])
Z([3,'日期'])
Z([3,'c8d76e-title'])
Z([3,'50px'])
Z([3,'c8d76e'])
Z([[7],[3,'itemPreOrderTimeStr']])
Z([3,'item'])
Z([[6],[[7],[3,'calendarData']],[3,'months']])
Z([3,'name'])
Z([3,'_p'])
Z([3,'a1439'])
Z([[8],'tap',[[9],[[8],'en',[1,'onMonthClick']],[[8],'args',[[4],[[5],[[5],[[7],[3,'item']]],[[7],[3,'months']]]]]]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'activeMonth']],[3,'name']],[[6],[[7],[3,'item']],[3,'name']]],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'activeMonth']],[3,'name']]],[[2,'==='],[[7],[3,'index']],[1,0]]]])
Z([[2,'&&'],[[7],[3,'activeItem']],[[6],[[6],[[7],[3,'activeItem']],[3,'days']],[3,'length']]])
Z([[7],[3,'activeDateId']])
Z([[7],[3,'activeMonth']])
Z(z[1])
Z(z[11])
Z([[8],'select',[[8],'en',[1,'onCalendarSelect']]])
Z([[7],[3,'activeItem']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_69=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_69_1()
var aLO=_n('view')
_rz(z,aLO,'class',0,e,s,gg)
var eNO=_mz(z,'a',['bind:_init',1,'border',1,'title',2,'titleClass',3,'titleWidth',4,'valueClass',5],[],e,s,gg)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,7,e,s,gg)){bOO.wxVkey=1
}
bOO.wxXCkey=1
_(aLO,eNO)
var oPO=_v()
_(aLO,oPO)
var xQO=function(fSO,oRO,cTO,gg){
var oVO=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],fSO,oRO,gg)
var cWO=_v()
_(oVO,cWO)
if(_oz(z,14,fSO,oRO,gg)){cWO.wxVkey=1
}
cWO.wxXCkey=1
_(cTO,oVO)
return cTO
}
oPO.wxXCkey=2
_2z(z,9,xQO,e,s,gg,oPO,'item','index','name')
var tMO=_v()
_(aLO,tMO)
if(_oz(z,15,e,s,gg)){tMO.wxVkey=1
var oXO=_mz(z,'b',['activeId',16,'activeMonth',1,'bind:_init',2,'bind:select',3,'data-t',4,'dates',5],[],e,s,gg)
_(tMO,oXO)
}
tMO.wxXCkey=1
tMO.wxXCkey=3
_(r,aLO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'] = [$gwx63_XC_69, './packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'] = $gwx63_XC_69( './packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("u2TG",Object.assign({},require("~/v.js").modules,{u2TG:function(t,e,a){a.r(e);var r=a("Fcif"),i={props:{itemPreOrderTimeStr:{type:String,default:""},calendarData:{type:Object,default:()=>({})},activeMonth:{type:Object,default:()=>({})},activeDateId:{type:String,default:""}},computed:{activeItem(){var{year:t,name:e}=this.activeMonth;return(this.calendarData.monthDataList||[]).filter(a=>+a.year===t&&+a.month===e).pop()}},methods:{onMonthClick(t){this.$emit("select-month",t)},onCalendarSelect(t){var{nearDateList:e}=t;if(e.length<4){var{year:a,name:i}=this.activeMonth,n=(this.calendarData.monthDataList||[]).filter(t=>+t.year===a&&+t.month===i+1).pop();if(n&&n.days&&n.days.length){var c=4-e.length,s=n.days.slice(0,c);e=e.concat(s)}}this.$emit("select-date",Object(r.a)({},t.date,{nearDateList:e}))}},ud:!0},n=a("9ZMt");e.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js");$gwx63_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_70 || [];
function gz$gwx63_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_70=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_70_1()
var aZO=_v()
_(r,aZO)
if(_oz(z,0,e,s,gg)){aZO.wxVkey=1
}
aZO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'] = [$gwx63_XC_70, './packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'] = $gwx63_XC_70( './packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Y5Kn",Object.assign({},require("~/v.js").modules,{Y5Kn:function(r,e,t){t.r(e);var u={props:{opt:Object},ud:!0},n=t("9ZMt");e.default=n.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js");$gwx63_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_71 || [];
function gz$gwx63_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_71=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_71_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'] = [$gwx63_XC_71, './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'] = $gwx63_XC_71( './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js";define("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aK1G",Object.assign({},require("~/v.js").modules,{aK1G:function(t,e,s){s.r(e);var i={props:{attribute:Object,skuValue:Object,selectedStr:String,disabled:Boolean},computed:{isChoosed(){var{kId:t}=this.attribute,e=t+":"+this.skuValue.id;return this.selectedStr&&this.selectedStr.indexOf(e)>-1}},methods:{onSelect(){this.disabled||this.$emit("select",{attribute:this.attribute,skuValue:this.skuValue})}},ud:!0},r=s("9ZMt");e.default=r.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js");$gwx63_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_72 || [];
function gz$gwx63_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'goodsAttributes']],[[6],[[6],[[7],[3,'opt']],[3,'goodsAttributes']],[3,'length']]])
Z([3,'index'])
Z([3,'attribute'])
Z([[6],[[7],[3,'opt']],[3,'goodsAttributes']])
Z(z[1])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'attribute']])
Z([3,'skuValue'])
Z([[6],[[7],[3,'attribute']],[3,'v']])
Z([3,'id'])
Z(z[7])
Z(z[5])
Z([3,'_p'])
Z([[8],'select',[[8],'en',[1,'onSelect']]])
Z([[2,'==='],[[6],[[7],[3,'skuValue']],[3,'textStatus']],[1,0]])
Z([[7],[3,'selectedStr']])
Z([[7],[3,'skuValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_72=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_72_1()
var b3O=_v()
_(r,b3O)
if(_oz(z,0,e,s,gg)){b3O.wxVkey=1
var o4O=_v()
_(b3O,o4O)
var x5O=function(f7O,o6O,c8O,gg){
var o0O=_mz(z,'b',['bind:_init',5,'isFirst',1,'skuRow',2],[],f7O,o6O,gg)
var cAP=_v()
_(o0O,cAP)
var oBP=function(aDP,lCP,tEP,gg){
var bGP=_mz(z,'a',['attribute',11,'bind:_init',1,'bind:select',2,'data-t',3,'disabled',4,'selectedStr',5,'skuValue',6],[],aDP,lCP,gg)
_(tEP,bGP)
return tEP
}
cAP.wxXCkey=4
_2z(z,9,oBP,f7O,o6O,gg,cAP,'skuValue','index','id')
_(c8O,o0O)
return c8O
}
o4O.wxXCkey=4
_2z(z,3,x5O,e,s,gg,o4O,'attribute','index','index')
}
b3O.wxXCkey=1
b3O.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'] = [$gwx63_XC_72, './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'] = $gwx63_XC_72( './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("g5RE",Object.assign({},require("~/v.js").modules,{g5RE:function(e,t,i){i.r(t);var s=i("Fcif"),r=i("US/N"),l=["discount","points","timelimitedDiscount","seckill","luckyDrawGroup","inSourcingFission","helpCut"],d=["seckill","inSourcingFission"],c={props:{opt:Object},data:()=>({selected:{},selectedStr:"",unSelectNameList:[],selectValueList:[],originPrice:{},totalPrice:0,diffPrice:{}}),computed:{skuId(){return this.opt.skuId}},watch:{opt:{handler(){this.init()},immediate:!0},skuId(){var{skuId:e,price:t}=this.opt;this.originPrice[e]||(this.originPrice[e]=t),this.setPluginData()}},methods:{init(){var{goodsId:e,goodsAttributes:t=[],skuId:i,price:s,reset:r=!1}=this.opt;t.length&&(e!==this.goodsId||r)&&(this.selected={},this.resetData(e)),this.originPrice[i]||(this.originPrice[i]=s),this.setPluginData()},getUnSelectNameList(){this.unSelectNameList=[],(this.opt.goodsAttributes||[]).forEach(e=>{var{kId:t,k:i}=e,s=this.selected[t];(!s||s.length<1)&&this.unSelectNameList.push(i)})},setSeletedValue(){var e=Object.keys(this.selected).reduce((e,t)=>((this.selected[t]||[]).forEach(i=>{e+=t+":"+i+";"}),e),"");this.selectedStr=e},getUpdatePrice(e){var t,{activityName:i,goodsId:c,skuId:a,kdtId:h}=e;if(this.unSelectNameList.length)return Promise.resolve(-1);var o=l.indexOf(i)>-1,u=Object.values(this.diffPrice).reduce((e,t)=>t?e+t:e,this.originPrice[a]||0);if(!o)return Promise.resolve(u);var n=((null==(t=this.opt)?void 0:t.goodsAttributes)||[]).map(e=>{var t=e.v.filter(t=>(this.selected[e.kId]||"").indexOf(t.id)>-1);return Object(s.a)({},e,{v:t})}),p=this.opt.activityInfo||{},g="";g=d.indexOf(p.activityType)>-1?p.activityAlias:""+(p.activityId||"");var f={type:p.activityType||"",identification:g};return Object(r.default)({path:"/wscgoods/detail-api/calculate-price.json",method:"POST",data:{itemId:c,skuId:a,itemSalePropList:JSON.stringify(n),activity:JSON.stringify(f),kdtId:h}}).then(e=>!e||void 0===e.umpTotalPrice&&void 0===e.pointNum?Promise.resolve(u):Promise.resolve(e.umpTotalPrice||0))},getValidteMessage(){if(this.unSelectNameList.length){var e=(this.opt.goodsAttributes||[]).reduce((e,t)=>(!1!==t.isNecessary&&(e[t.kId]=t.k),e),{}),t=Object.keys(e).filter(e=>!this.selected[e]||this.selected[e].length<1).map(t=>e[t]);if(t.length)return{goodsAttributes:"请选择"+t.join("；")}}return{}},setPluginData(){var e,t;if(null!=(e=this.opt)&&null!=(t=e.goodsAttributes)&&t.length){var{activityName:i,goodsId:s,kdtId:r,skuId:l}=this.opt;this.setSeletedValue(),this.getUnSelectNameList(),this.getUpdatePrice({activityName:i,goodsId:s,kdtId:r,skuId:l}).then(e=>{this.$emit("change",{name:"goodsAttributes",priority:20,pluginsResult:{goodsAttributes:this.selected},invalidMessage:this.getValidteMessage(),view:{price:e,selectTextExtra:{selectValueList:this.selectValueList,unSelectNameList:this.unSelectNameList}}})})}},onSelect(e){var{attribute:t,skuValue:i}=e,{kId:s,isMultiple:r,v:l}=t,{id:d,name:c,price:a}=i,h=this.selected[s];if(h&&0!==h.length){if(h.indexOf(d)>-1)this.totalPrice-=a,this.diffPrice[d]=void 0,this.selected[s].splice(h.indexOf(d),1),this.selectValueList.splice(this.selectValueList.indexOf(c),1);else if(h.length>0&&r)this.selected[s].push(d),this.totalPrice+=a,this.diffPrice[d]=a,this.selectValueList.push(c);else if(h.length>0&&!r){var o=l.filter(e=>e.id===h[0]).pop();this.selected[s]=[d],this.totalPrice=this.totalPrice-o.price+a,this.diffPrice[h[0]]=void 0,this.diffPrice[d]=a,this.selectValueList.splice(this.selectValueList.indexOf(o.name),1),this.selectValueList.push(c)}}else this.selected[s]=[d],this.totalPrice+=a,this.diffPrice[d]=a,this.selectValueList.push(c);this.setPluginData()},resetData(e){var t={},i=[];this.originPrice={},this.totalPrice=0,this.diffPrice={};var r=this.selected;(this.opt.goodsAttributes||[]).forEach(e=>{var s,l=r[e.kId]||(null==(s=this.opt.selected)?void 0:s[e.kId]);e.v&&1===e.v.length&&!l&&(t[e.kId]=[e.v[0].id],i.push(e.v[0].name),this.totalPrice+=e.v[0].price,this.diffPrice[e.v[0].id]=e.v[0].price),l&&l.length&&(t[e.kId]=[],e.v.forEach(s=>{l.indexOf(s.id)>-1&&(i.push(s.name),t[e.kId].push(s.id),this.totalPrice+=s.price,this.diffPrice[s.id]=s.price)}))}),this.selected=Object(s.a)({},t),this.goodsId=e}},ud:!0},a=i("9ZMt");t.default=a.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js");$gwx63_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_73 || [];
function gz$gwx63_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLadderGroupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_73=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_73_1()
var xIP=_v()
_(r,xIP)
if(_oz(z,0,e,s,gg)){xIP.wxVkey=1
}
xIP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'] = [$gwx63_XC_73, './packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'] = $gwx63_XC_73( './packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("C0vF",Object.assign({},require("~/v.js").modules,{C0vF:function(e,r,i){i.r(r);var t=i("Fcif"),s=i("NHEX"),a=i.n(s),d=i("jmjq"),u=i.n(d),c={props:{opt:Object},data:()=>({isLadderGroupon:!1,ladderList:[],curLadder:-1}),watch:{opt:{handler(){this.init()},immediate:!0}},methods:{init(){this.isLadderGroupon=!!this.opt.ladderGroupOn&&"ladderGroupOn"===this.opt.activityName,this.ladderList=this.getLadderList(),this.setPluginsData()},getLadderList(){var{skuId:e,ladderGroupOn:r,noneSku:i}=this.opt,s=a()(r,"ladderList",{});if(!1==!!e&&!i){var d=(e=>{var r={};return Object.keys(e).forEach(i=>{e[i].forEach(e=>{r[e.scale]?r[e.scale].push(e.skuPrice):r[e.scale]=[e.skuPrice]})}),r})(s);return Object.keys(d).map(e=>{var r=d[e],i=Math.max(...r),t=Math.min(...r);return i===t?{scale:e,skuPriceString:u()(t)}:{scale:e,skuPriceString:u()(t)+"起"}})}var c=s[e];return c&&c.length?c.map(e=>Object(t.a)({},e,{skuPriceString:u()(e.skuPrice)})):[]},getValidteMessage(){return this.isLadderGroupon&&-1===this.curLadder?{ladderGroupOn:"请选择拼团类型"}:{}},setPluginsData(){var{noneSku:e,selectedSkuComb:r,ladderGroupOn:i}=this.opt;if(i)if(this.isLadderGroupon){var t={},s=!e&&null===r,a={showPriceRange:-1===this.curLadder};-1===this.curLadder||s||(t.ladderGroupOn={scale:this.ladderList[this.curLadder].scale},a={price:this.ladderList[this.curLadder].skuPrice,minPrice:this.ladderList[this.curLadder].skuPrice,maxPrice:this.ladderList[this.curLadder].skuPrice,showPriceRange:!1}),this.$emit("change",{name:"ladderGroupOn",priority:50,pluginsResult:t,invalidMessage:this.getValidteMessage(),view:a})}else this.$emit("change",{name:"ladderGroupOn",priority:50,view:{}})},onSelect(e){this.isSelect=!0,this.curLadder===e?this.curLadder=-1:this.curLadder=e,this.setPluginsData()}},ud:!0},n=i("9ZMt");r.default=n.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js");$gwx63_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_74 || [];
function gz$gwx63_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tips']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_74=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_74_1()
var fKP=_v()
_(r,fKP)
if(_oz(z,0,e,s,gg)){fKP.wxVkey=1
}
fKP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'] = [$gwx63_XC_74, './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'] = $gwx63_XC_74( './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js";define("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("CF91",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{CF91:function(e,t,i){i.r(t);var s=i("NHEX"),r=i.n(s),u=i("eDYq"),o={name:"PeriodBuyTips",props:{opt:Object},data:()=>({tips:""}),watch:{opt:{handler(){this.setTips()},immediate:!0}},methods:{getPeriodbuyNum(){var e=r()(this.opt,"periodBuy.periodSku",[]);if(1===e.length)return e[0].num;var t="",{selectedId:i=0}=this.opt;return!i||e.length<1||e.some(e=>e.skuId===i&&(t=e.num,!0)),t},setTips(){var{period:e}=this.opt.periodBuy||{},t=this.getPeriodbuyNum();if(t){var i=this.opt.skuNum*t;this.tips=u.b[e]?u.b[e]+"1期，共"+t+"期，共"+i+"件":"共"+t+"期，共"+i+"件"}else this.tips=""}},ud:!0},d=i("9ZMt");t.default=d.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js");$gwx63_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_75 || [];
function gz$gwx63_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'opt']],[3,'periodBuy']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_75=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_75_1()
var hMP=_v()
_(r,hMP)
if(_oz(z,0,e,s,gg)){hMP.wxVkey=1
}
hMP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'] = [$gwx63_XC_75, './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'] = $gwx63_XC_75( './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("k0sZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{k0sZ:function(e,i,t){t.r(i);var s=t("eDYq"),r={props:{opt:Object},data:()=>({deliverTimeId:"",skuExtraList:[]}),watch:{opt:{handler(){this.setInitData()},immediate:!0}},methods:{setInitData(){var{deliveryTimeList:e=[],period:i=0}=this.opt.periodBuy||{};this.skuExtraList=e.map(e=>({id:e,name:s.a[i][e]})),this.setPluginsData()},getValidteMessage(){return this.opt.periodBuy&&""===this.deliverTimeId?{periodBuy:"请选择配送方式"}:{}},setPluginsData(){var e;if(null!=(e=this.opt)&&e.periodBuy){var i=""!==this.deliverTimeId?{deliverTimeId:this.deliverTimeId}:null,t=[{text:"周期购"},...(this.opt.tags||[])];this.$emit("change",{name:"periodBuy",priority:30,pluginsResult:{periodBuy:i},invalidMessage:this.getValidteMessage(),view:{tags:t,hideStock:!0,stepperTitle:"每期配送数量"}})}},onSelect(e){var i=this.deliverTimeId===e?"":e;this.deliverTimeId=i,this.setPluginsData()}},ud:!0},a=t("9ZMt");i.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js");$gwx63_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_76 || [];
function gz$gwx63_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pointInfo']])
Z([3,'_tic'])
Z([3,'b7294 ff4b8'])
Z([3,'#646566'])
Z([[6],[[7],[3,'pointInfo']],[3,'icon']])
Z([3,'16px'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_76=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_76_1()
var cOP=_v()
_(r,cOP)
if(_oz(z,0,e,s,gg)){cOP.wxVkey=1
var oPP=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(cOP,oPP)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'] = [$gwx63_XC_76, './packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'] = $gwx63_XC_76( './packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hoLk",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{hoLk:function(t,e,s){s.r(e);var o=s("ONqW"),a=s("7p7D"),i=s("XV13"),n={props:{opt:Object},data:()=>({resultInfo:null}),computed:{pointInfo(){return this.resultInfo?Object(i.a)(this.resultInfo):null}},watch:{opt:{handler(){this.initData()},immediate:!0}},methods:{initData(){this.opt.show&&this.opt.alias&&Object(a.a)({alias:this.opt.alias}).then(t=>{if(t){this.resultInfo=t;var e={userCount:t.userCount,type:this.pointInfo.typeName,tagCount:t.tags.length,tagContent:t.tags,component:"sku"};Object(o.a)().log({et:"view",ei:"goods_sku_selling_point_view",en:"sku面板评价标签曝光",pt:"g",params:e})}}).catch(t=>{})}},ud:!0},u=s("9ZMt");e.default=u.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js");$gwx63_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_77 || [];
function gz$gwx63_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_77=true;
var x=['./packages/goods-core/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_77_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/index.wxml'] = [$gwx63_XC_77, './packages/goods-core/index.wxml'];else __wxAppCode__['packages/goods-core/index.wxml'] = $gwx63_XC_77( './packages/goods-core/index.wxml' );
	;__wxRoute = "packages/goods-core/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/index.js";define("packages/goods-core/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
Page({})
},{isPage:true,isComponent:true,currentFile:'packages/goods-core/index.js'});require("packages/goods-core/index.js");$gwx63_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_78 || [];
function gz$gwx63_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'key'])
Z([3,'item'])
Z([[7],[3,'scoreList']])
Z(z[0])
Z([3,'b0e26'])
Z([3,'_tic'])
Z([[6],[[7],[3,'item']],[3,'color']])
Z([3,'star'])
Z([[7],[3,'size']])
Z([[6],[[7],[3,'item']],[3,'isHalf']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'voidColor']])
Z([3,'c9982a'])
Z(z[7])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_78=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_78_1()
var tSP=_v()
_(r,tSP)
var eTP=function(oVP,bUP,xWP,gg){
var fYP=_n('view')
_rz(z,fYP,'class',4,oVP,bUP,gg)
var h1P=_mz(z,'a',['bind:_init',5,'color',1,'name',2,'size',3],[],oVP,bUP,gg)
_(fYP,h1P)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,9,oVP,bUP,gg)){cZP.wxVkey=1
var o2P=_mz(z,'a',['bind:_init',10,'color',1,'customClass',2,'name',3,'size',4],[],oVP,bUP,gg)
_(cZP,o2P)
}
cZP.wxXCkey=1
cZP.wxXCkey=3
_(xWP,fYP)
return xWP
}
tSP.wxXCkey=4
_2z(z,2,eTP,e,s,gg,tSP,'item','key','key')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'] = [$gwx63_XC_78, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'] = $gwx63_XC_78( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Vj+C",Object.assign({},require("~/v.js").modules,{"Vj+C":function(r,o,e){e.r(o);var t={name:"review-rate",props:{count:Number,size:String,score:Number,color:String,voidColor:String},computed:{scoreList(){for(var r=[],o=1;o<=this.count;o++){var e=this.score>o&&this.score<o+1,t=o<=this.score&&!e?this.color:this.voidColor;r.push({color:t,isHalf:e,voidColor:this.color})}return r}},ud:!0},s=e("9ZMt");o.default=s.default.component(t)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js");$gwx63_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_79 || [];
function gz$gwx63_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'a2da5'])
Z([[8],'tap',[[8],'en',[1,'toEvaluationList']]])
Z([[7],[3,'showLink']])
Z([[2,'||'],[[7],[3,'cellTitle']],[1,'商品评价']])
Z([3,'c43d00'])
Z([[2,'||'],[[7],[3,'cellValue']],[1,'暂无评价']])
Z([3,'eb06d'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_79=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_79_1()
var o4P=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'class',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(r,o4P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'] = [$gwx63_XC_79, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'] = $gwx63_XC_79( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("SOdg",Object.assign({},require("~/v.js").modules,{SOdg:function(t,e,a){a.r(e);var i=a("Fcif"),r=a("ONqW"),s=a("YeA1"),u={props:{alias:String,kdtId:Number,count:{type:Number,default:0},rate:{type:Number,default:0},listParams:{type:Object,default:()=>({})}},computed:{cellValue(){return this.count>0?this.rate>0?"好评率："+this.rate+"%":"查看全部":"暂无评价"},cellTitle(){return"商品评价"+(this.count>0?" ("+this.count+")":"")},showLink(){return this.count>0}},methods:{toEvaluationList(){if(Object(r.a)().log({et:"click",ei:"customer_reviews",en:"点击评价"}),0!==this.count){var{alias:t,kdtId:e}=this,a=Object(i.a)({},this.listParams,{showSummaryTag:!0,kdtId:e,alias:t});Object(s.a)().dmc.navigate("GoodsEvaluationList",a)}}},ud:!0},c=a("9ZMt");e.default=c.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js");$gwx63_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_80 || [];
function gz$gwx63_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'c19e6f'])
Z(z[0])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'showEvaluationList']]])
Z([[7],[3,'tags']])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'id'])
Z(z[0])
Z(z[3])
Z([3,'d47c5'])
Z(z[4])
Z(z[0])
Z([[7],[3,'item']])
Z([[7],[3,'memberLabel']])
Z([[7],[3,'themeTag']])
Z(z[0])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[8],'clickImgOnDisabled',[[8],'en',[1,'showEvaluationList']]])
Z([[6],[[7],[3,'item']],[3,'picturesList']])
Z([[6],[[7],[3,'item']],[3,'specification']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_80=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_80_1()
var a6P=_mz(z,'b',['bind:_init',0,'class',1],[],e,s,gg)
var t7P=_mz(z,'c',['bind:_init',2,'bind:tap',1,'data-t',2,'tags',3],[],e,s,gg)
_(a6P,t7P)
var e8P=_v()
_(a6P,e8P)
var b9P=function(xAQ,o0P,oBQ,gg){
var cDQ=_mz(z,'a',['bind:_init',9,'bind:tap',1,'class',2,'data-t',3],[],xAQ,o0P,gg)
var hEQ=_mz(z,'e',['bind:_init',13,'item',1,'memberLabel',2,'themeTag',3],[],xAQ,o0P,gg)
_(cDQ,hEQ)
var oFQ=_mz(z,'d',['bind:_init',17,'bind:click-img-on-disabled',1,'content',2,'data-t',3,'images',4,'skuDesc',5],[],xAQ,o0P,gg)
_(cDQ,oFQ)
_(oBQ,cDQ)
return oBQ
}
e8P.wxXCkey=4
_2z(z,7,b9P,e,s,gg,e8P,'item','index','id')
_(r,a6P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'] = [$gwx63_XC_80, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'] = $gwx63_XC_80( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("o0vd",Object.assign({},require("~/v.js").modules,{o0vd:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("YeA1"),d=a("ONqW"),o={name:"review-detail",props:{list:Array,tags:Array,alias:String,goodsId:Number,kdtId:Number,memberLabel:Number,listParams:Object,themeTag:Object},watch:{"list.length":{immediate:!0,handler(){var t;if((null==(t=this.list)?void 0:t.length)>=2){var{picturesList:e=[],content:a=""}=this.list[1]||{};Object(d.a)().log({et:"view",ei:"goods_eva_second_view",en:"商详第2条评价曝光",pt:"g",pi:this.goodsId,params:{goods_id:this.goodsId,has_image:Number(e.length>0),content_length:a.length}})}}}},methods:{showEvaluationList(t){var{alias:e,kdtId:a}=this,d=Object(i.a)({},this.listParams,{showSummaryTag:!0,kdtId:a,alias:e});t&&t.tagCode&&(d.tagCode=t.tagCode),Object(s.a)().dmc.navigate("GoodsEvaluationList",d)}},ud:!0},r=a("9ZMt");e.default=r.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js");$gwx63_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_81 || [];
function gz$gwx63_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'formatedImages']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_81=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_81_1()
var oHQ=_v()
_(r,oHQ)
if(_oz(z,0,e,s,gg)){oHQ.wxVkey=1
}
oHQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'] = [$gwx63_XC_81, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'] = $gwx63_XC_81( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("uPzk",Object.assign({},require("~/v.js").modules,{uPzk:function(e,r,t){t.r(r);var a=t("882d"),i=t("KEq0"),s=t.n(i),d={props:{images:Array,disablePreview:{type:Boolean,default:!1}},computed:{formatedImages(){return this.images.map(e=>s()(e,"!300x0.jpg"))}},methods:{preview(e){if(this.disablePreview)this.$emit("click-on-disabled");else{var{index:r}=e.target.dataset;(r||0===r)&&Object(a.d)({current:+r,urls:this.images.map(e=>s()(e,"!730x0.jpg"))})}}},ud:!0},u=t("9ZMt");r.default=u.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js");$gwx63_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_82 || [];
function gz$gwx63_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'content']],[[6],[[7],[3,'images']],[3,'length']]])
Z([3,'c630a'])
Z([[7],[3,'content']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'c0fd52'])
Z([[8],'clickOnDisabled',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'click-img-on-disabled']]]]]])
Z([[7],[3,'disablePreview']])
Z([[7],[3,'images']])
Z([[7],[3,'skuDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_82=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_82_1()
var aJQ=_v()
_(r,aJQ)
if(_oz(z,0,e,s,gg)){aJQ.wxVkey=1
var tKQ=_n('view')
_rz(z,tKQ,'class',1,e,s,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,2,e,s,gg)){eLQ.wxVkey=1
}
var oNQ=_mz(z,'a',['bind:_init',3,'bind:click-on-disabled',1,'class',2,'data-t',3,'disablePreview',4,'images',5],[],e,s,gg)
_(tKQ,oNQ)
var bMQ=_v()
_(tKQ,bMQ)
if(_oz(z,9,e,s,gg)){bMQ.wxVkey=1
}
eLQ.wxXCkey=1
bMQ.wxXCkey=1
_(aJQ,tKQ)
}
aJQ.wxXCkey=1
aJQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'] = [$gwx63_XC_82, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'] = $gwx63_XC_82( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Ger5",Object.assign({},require("~/v.js").modules,{Ger5:function(e,r,t){t.r(r);var n={name:"review-item-content",props:{content:String,skuDesc:String,images:Array,disablePreview:{type:Boolean,default:!0}},ud:!0},i=t("9ZMt");r.default=i.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js");$gwx63_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_83 || [];
function gz$gwx63_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ff829'])
Z([3,'b3c6b'])
Z([[7],[3,'memberLevel']])
Z([[7],[3,'memberName']])
Z([[7],[3,'isSvipMember']])
Z([[6],[[7],[3,'item']],[3,'userReBuyModel']])
Z([3,'_tic'])
Z([3,'f6117'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[8])
Z(z[6])
Z([[7],[3,'rateColor']])
Z([1,5])
Z([1,true])
Z([[7],[3,'score']])
Z([[7],[3,'rateSize']])
Z([3,'#DCDEE0'])
Z([3,'star'])
Z([[7],[3,'showDate']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_83=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_83_1()
var oPQ=_n('view')
var cRQ=_n('view')
_rz(z,cRQ,'class',0,e,s,gg)
var hSQ=_n('view')
_rz(z,hSQ,'class',1,e,s,gg)
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,2,e,s,gg)){oTQ.wxVkey=1
}
var cUQ=_v()
_(hSQ,cUQ)
if(_oz(z,3,e,s,gg)){cUQ.wxVkey=1
var lWQ=_v()
_(cUQ,lWQ)
if(_oz(z,4,e,s,gg)){lWQ.wxVkey=1
}
lWQ.wxXCkey=1
}
var oVQ=_v()
_(hSQ,oVQ)
if(_oz(z,5,e,s,gg)){oVQ.wxVkey=1
var aXQ=_mz(z,'a',['bind:_init',6,'customClass',1,'hairline',2,'plain',3],[],e,s,gg)
_(oVQ,aXQ)
}
oTQ.wxXCkey=1
cUQ.wxXCkey=1
oVQ.wxXCkey=1
oVQ.wxXCkey=3
_(cRQ,hSQ)
var tYQ=_mz(z,'b',['bind:_init',10,'color',1,'count',2,'readonly',3,'score',4,'size',5,'voidColor',6,'voidIcon',7],[],e,s,gg)
_(cRQ,tYQ)
_(oPQ,cRQ)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,18,e,s,gg)){fQQ.wxVkey=1
}
fQQ.wxXCkey=1
_(r,oPQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'] = [$gwx63_XC_83, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'] = $gwx63_XC_83( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("0o4M",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"0o4M":function(e,r,t){t.r(r);var m=t("7NcC"),s=t("KEq0"),i=t.n(s),a={name:"review-item-header",mixins:[t("KrsW").b.externalClassesMixin(["custom-name-class"])],props:{item:Object,memberLabel:Number,rateSize:{type:String,default:"10px"},rateColor:{type:String,default:"var(--score, #ff5200)"},showDate:{type:Boolean,default:!1},themeTag:{type:Object,default:()=>({})}},data:()=>({svipIcon:i()(m.c,"small")}),computed:{score(){return this.item.score/20},member(){return this.item.userLevelModel},memberLevel(){return 0==+this.memberLabel&&this.member?i()(m.d[this.member.level]||"","small"):""},memberName(){return 1==+this.memberLabel&&this.member&&this.member.levelName||""},isSvipMember(){return(this.member||{}).levelGroup===m.b.Svip}},ud:!0},l=t("9ZMt");r.default=l.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js");$gwx63_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_84 || [];
function gz$gwx63_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_84=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_84_1()
var b1Q=_v()
_(r,b1Q)
if(_oz(z,0,e,s,gg)){b1Q.wxVkey=1
}
b1Q.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'] = [$gwx63_XC_84, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'] = $gwx63_XC_84( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NoNQ",Object.assign({},require("~/v.js").modules,{NoNQ:function(e,s,t){t.r(s);var r={name:"review-tags",mixins:[t("KrsW").b.externalClassesMixin(["custom-tags-class"])],props:{tags:Array,showCount:{type:Boolean,default:!1}},methods:{handleClick(e){this.$emit("click",e)}},ud:!0},a=t("9ZMt");s.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js");$gwx63_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_85 || [];
function gz$gwx63_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomerReviews']])
Z([3,'c96a62'])
Z([3,'js-nav-review'])
Z([[7],[3,'alias']])
Z([3,'_tic'])
Z([[6],[[7],[3,'review']],[3,'count']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'listParams']])
Z([[7],[3,'rate']])
Z([[2,'>'],[[6],[[6],[[7],[3,'review']],[3,'reviews']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[7],[3,'goodsId']])
Z(z[6])
Z([[6],[[7],[3,'review']],[3,'reviews']])
Z(z[7])
Z([[6],[[7],[3,'shopConfig']],[3,'evaluationMemberLabel']])
Z([[6],[[7],[3,'review']],[3,'tags']])
Z([[7],[3,'themeTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_85=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_85_1()
var x3Q=_v()
_(r,x3Q)
if(_oz(z,0,e,s,gg)){x3Q.wxVkey=1
var o4Q=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var c6Q=_mz(z,'a',['alias',3,'bind:_init',1,'count',2,'kdtId',3,'listParams',4,'rate',5],[],e,s,gg)
_(o4Q,c6Q)
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,9,e,s,gg)){f5Q.wxVkey=1
var h7Q=_mz(z,'b',['alias',10,'bind:_init',1,'goodsId',2,'kdtId',3,'list',4,'listParams',5,'memberLabel',6,'tags',7,'themeTag',8],[],e,s,gg)
_(f5Q,h7Q)
}
f5Q.wxXCkey=1
f5Q.wxXCkey=3
_(x3Q,o4Q)
}
x3Q.wxXCkey=1
x3Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'] = [$gwx63_XC_85, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'] = $gwx63_XC_85( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js";define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("St4M",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{St4M:function(t,e,i){i.r(e);var a=i("Fcif"),s=i("9ZMt"),r=i("US/N"),o=i("BXdv"),u=i.n(o),n=i("7NcC"),d=i("Shdd"),c=i("YeA1"),h=[{name:"",bgClass:"",innerClass:""}],l={name:"goods-review-block",props:{placeholder:String},data(){var{alias:t="",kdtId:e=0,shopConfig:i={},goodsBaseInfo:a={},staticConfig:r={},memberActivity:o={},pageFeature:u={},umpActivityData:{currentActivity:n={}}={}}=s.default.getGlobal("GOODS_DATA")||{};return{alias:t,goodsId:a.id,kdtId:e,rate:0,shopConfig:i,review:{count:0,tags:[],reviews:[]},staticConfig:r,memberActivity:o,currentActivity:n,pageFeature:u,bigButtons:[],disabledBigButton:[],themeTag:{}}},computed:{showCustomerReviews(){return!(!this.shopConfig.showCustomerReviews||!this.alias)},goodsFavorableRate(){return this.shopConfig.goodsFavorableRate},listParams(){var t,e=!((this.disabledBigButton||[]).length||(this.currentActivity||{}).isEnd),{type:i,subType:a}=this.currentActivity||{},s=Object.keys(this.memberActivity||{}).join(";"),r=a||i||"",o=r&&s?";":"",{showForbidBuyBtn:u}=this.pageFeature,n=(null==(t=this.ctx.lambdas)?void 0:t.getAutoShowSkuParams(this.bigButtons,u))||{},d=this.getGoodsQuery();return{canBuy:Number(e),activity:encodeURIComponent(""+r+o+s),popSku:Number(n.canAutoShow)||0,goodsId:this.goodsId,extra:JSON.stringify(d)}}},watch:{showCustomerReviews:{handler(t){t&&this.fetchReviewDetail(this.alias)},immediate:!0}},created(){Object(c.b)(this,["alias","kdtId","shopConfig","staticConfig","memberActivity","currentActivity","bigButtons","disabledBigButton","pageFeature","themeTag"]),Object(c.b)(this,{goodsBaseInfo:t=>{this.goodsId=t.id}}),Object(c.e)(this,{getNavItemTop:Object(d.b)(this,"#js-nav-review","goodsReviewBlock")})},methods:{getGoodsQuery(){var{activityId:t,activityType:e,type:i,umpAlias:a,umpType:s,ump_type:r,ump_alias:o}=this.$getPageQuery(),u={activityId:t,activityType:"helpcut"===i?n.a:i||e,ump_alias:a||o,ump_type:s||r};return Object.keys(u).reduce((t,e)=>(u[e]&&(t[e]=u[e]),t),{})},formatSummaryTags(t){var e=t.tagSummaryModels||[];return{count:t.evaluationTotalCount||0,tags:e.map(t=>{var e=h.find(e=>e.name===t.tagName),i="",s="tag-text__main";return e&&(i=""+e.bgClass,s+=" "+e.innerClass),Object(a.a)({},t,{bgClass:i,innerClass:s})})}},formatReviewData(t){void 0===t&&(t=[]);var e=[],i=!1;return t.slice(0,2).forEach((t,s)=>{var r,o=null==(r=t.evaluationModels)?void 0:r.find(t=>1===t.evaluationType);o&&(0===s&&(o.picturesList||[]).length>0&&(i=!0),s>=1&&i||e.push(Object(a.a)({},t,o)))}),e},fetchReviewDetail(t){Object(r.default)({path:"/wscgoods/tee-app/item/least-top-review-list.json",data:{alias:t,allowSummaryTag:!0,querySize:2},options:{useCdn:!0},withCredentials:!0}).then(t=>{var{reviewList:e=[],itemSummary:i={}}=t||{},s=this.formatSummaryTags(i);this.review=Object(a.a)({},s,{reviews:this.formatReviewData(e)});var{goodsFavorableRate:r}=this;if(r&&r.show&&i.highPraiseRate){var o=u()(100*i.highPraiseRate,2);if(o<+r.rate)return;this.rate=+o}})}},ud:!0};e.default=s.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js");$gwx63_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_86 || [];
function gz$gwx63_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_86=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_86_1()
var c9Q=_v()
_(r,c9Q)
if(_oz(z,0,e,s,gg)){c9Q.wxVkey=1
}
c9Q.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'] = [$gwx63_XC_86, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'] = $gwx63_XC_86( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Moc2",Object.assign({},require("~/v.js").modules,{Moc2:function(e,o,r){r.r(o);var s={name:"share-guide",props:{show:{type:Boolean,default:!1}},methods:{onClose(){this.$emit("close")}},ud:!0},t=r("9ZMt");o.default=t.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js");$gwx63_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_87 || [];
function gz$gwx63_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[2,'!'],[[7],[3,'isWxShareImg']]]])
Z([3,'_p'])
Z([3,'c5ebeb'])
Z([[8],'tap',[[9],[[8],'en',[1,'closePop']],[[8],'et',[1,'stop']]]])
Z([a,[3,'margin-top:'],[[2,'+'],[[7],[3,'statusBarHeight']],[1,'px']]])
Z([3,'c8811d'])
Z([[7],[3,'isLoaded']])
Z([[2,'!'],[[7],[3,'isLoaded']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_87=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_87_1()
var lAR=_v()
_(r,lAR)
if(_oz(z,0,e,s,gg)){lAR.wxVkey=1
var aBR=_mz(z,'view',['catch:tap',1,'class',1,'data-t',2,'style',3],[],e,s,gg)
var tCR=_n('view')
_rz(z,tCR,'class',5,e,s,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,6,e,s,gg)){eDR.wxVkey=1
}
var bER=_v()
_(tCR,bER)
if(_oz(z,7,e,s,gg)){bER.wxVkey=1
}
eDR.wxXCkey=1
bER.wxXCkey=1
_(aBR,tCR)
_(lAR,aBR)
}
lAR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'] = [$gwx63_XC_87, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'] = $gwx63_XC_87( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UZ0f",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{UZ0f:function(e,t,s){s.r(t);var i=s("+I+c"),a=s("Fcif"),o=s("9ZMt"),d=s("MLLI"),h=s("882d"),r=s("AGZf"),n=s("lgMb"),c=s("w2Y9"),g=s.n(c),l=s("FSSn"),p=s("Hb1V"),m=["page"],u={name:"poster-pop",props:{show:Boolean,kdtId:Number,offlineId:Number,rootKdtId:Number,alias:String,shareQuery:{type:Object,default:()=>({})},needAddVideoIcon:Boolean,isShareStyle:Boolean,isWxShareImg:Boolean},data:()=>({isLoaded:!1,previewImg:void 0,statusBarHeight:Object(d.b)().statusBarHeight,posterHeight:void 0,skeletonHeight:void 0}),logicData:()=>({scene:"",page:""}),watch:{show(e){e&&this.doGetPoster()},alias(e,t){t&&e!==t&&(this.isLoaded=!1)}},methods:{closePop(){this.$emit("close")},getAppParams(e){var t=this.getPosterParams(),s="/pages/goods/detail/index",i="weapp"===o.default.getEnv()?"pages/common/blank-page/index":s,d=Object(a.a)({},t,{page:this.isShareStyle?Object(p.c)(s):s});t.activityId&&t.type&&(d.activityType="helpcut"===t.type?"helpCut":t.type),this.offlineId&&(d.offlineId=this.offlineId);var h=this.rootKdtId||this.kdtId,r=Object(a.a)({},d,{share_from:"poster",kdtId:String(h),guestKdtId:String(this.kdtId),dcPs:t.dc_ps});return Object(a.a)({},d,{retry:e,kdtId:h,alias:this.alias,page:this.isShareStyle?Object(p.c)(i):i,scene:encodeURIComponent(JSON.stringify(r)),isSupportHideUserInfo:!0,noAuction:!0,autoHeight:1,needAddVideoIcon:this.needAddVideoIcon?1:0})},getWebParams(e){var t=this.getPosterParams(),s=window.location.href,i=g.a.add(this.isShareStyle?Object(p.c)(s,this.alias):s,t),o=Object(a.a)({},t,{retry:e,alias:this.alias,kdtId:this.kdtId,url:encodeURIComponent(i),needAddVideoIcon:this.needAddVideoIcon?1:0});return this.offlineId&&(o.offlineId=this.offlineId),o},doGetPoster(e){(void 0===e&&(e=0),this.isWxShareImg&&wx.showLoading({title:"正在生成海报"}),this.isLoaded)?this.isWxShareImg&&this.showWxShareImg():("web"===o.default.getEnv()?Object(l.e)(this.getWebParams(e)):Object(l.c)(this.getAppParams(e))).then(e=>{var{imgUrl:t,page:s,scene:i}=e;this.previewImg=t,this.page=s,this.scene=i,this.isWxShareImg&&this.showWxShareImg(),this.isLoaded=!0}).catch(t=>{0===e?setTimeout(()=>{this.doGetPoster(1)},1e3):(this.closePop(),Object(n.b)(t,{message:"海报生成失败，请稍后重试"}))})},getPosterParams(){var e=this.$getPageQuery(),t=this.toHumpObj(e);return Object(a.a)({},e,t,{share_from:"poster"},{kdtId:this.kdtId},this.shareQuery)},clickSaveImage(){"ant"!==o.default.getEnv()?o.default.$native.getSetting({success:e=>{!1===e.authSetting["scope.writePhotosAlbum"]?this.showAuthModal():o.default.$native.downloadFile({url:this.previewImg,success:e=>{this.saveImg(e.tempFilePath)},fail:()=>{Object(r.a)({message:"图片下载失败，请稍后重试",position:"bottom"})}})}}):this.saveImg(this.previewImg)},saveImg(e){Object(h.e)(e).then(()=>{Object(r.a)({message:"保存成功",position:"bottom"})})},toHump:e=>e.replace(/_(\w)/g,function(e,t){return t.toUpperCase()}),toHumpObj(e){var t={};for(var s of Object.keys(e))t[this.toHump(s)]=e[s];return t},onPosterLoad(e){this.posterHeight||(this.posterHeight=this.getImageHeight(e.detail)),this.isLoaded=!0},onSkeletonLoad(e){this.skeletonHeight||(this.skeletonHeight=this.getImageHeight(e.detail))},getImageHeight(e){var{width:t=0,height:s=0}=void 0===e?{}:e;if(0!=+t){var{windowWidth:i}=Object(d.b)();return .64*("web"===o.default.getEnv()?Math.max(540,i):i)/t*s||void 0}},showWxShareImg(){wx.downloadFile({url:this.previewImg,success:e=>{var t=JSON.parse(this.scene),{page:s}=t,a=Object(i.a)(t,m),o=g.a.add(s,a),d=g.a.add(this.page,{weappSharePath:o});wx.showShareImageMenu({path:e.tempFilePath,needShowEntrance:!0,entrancePath:d,success:()=>{Object(r.a)({message:"操作成功",position:"bottom"})},fail:e=>{e.errMsg.includes("auth deny")&&this.showAuthModal()},complete:this.closePop})},complete(){wx.hideLoading()}})},showAuthModal(){o.default.$native.showModal({title:"无法保存",content:"请前往开启“添加到相册”开关。",cancelText:"取消",confirmText:"前往",success:e=>{e.confirm&&o.default.$native.openSetting({})}})}},ud:!0};t.default=o.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js");$gwx63_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_88 || [];
function gz$gwx63_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,'copy']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b0-24']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-6']]])
Z([[7],[3,'authTypeList']])
Z(z[0])
Z([3,'_p'])
Z([[8],'next',[[8],'en',[1,'onItemClick']]])
Z([[7],[3,'kdtId']])
Z([1,false])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_88=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_88_1()
var xGR=_n('view')
var oHR=_v()
_(xGR,oHR)
if(_oz(z,1,e,s,gg)){oHR.wxVkey=1
var fIR=_v()
_(oHR,fIR)
if(_oz(z,2,e,s,gg)){fIR.wxVkey=1
var cJR=_mz(z,'a',['authTypeList',3,'bind:_init',1,'bind:next',2,'data-t',3,'kdtId',4,'needUpdateNicknameAndAvatar',5,'rmId',6,'type',7],[],e,s,gg)
_(fIR,cJR)
}
fIR.wxXCkey=1
fIR.wxXCkey=3
}
else{oHR.wxVkey=2
}
oHR.wxXCkey=1
oHR.wxXCkey=3
_(r,xGR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'] = [$gwx63_XC_88, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'] = $gwx63_XC_88( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js";define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3U/6",Object.assign({},require("~/v.js").modules,{"3U/6":function(t,e,i){i.r(e);var r=i("YeA1"),s={props:{item:Object},data:()=>({kdtId:0}),computed:{authTypeList(){return"poster"===this.item.type?["nicknameAndAvatar"]:[]}},created(){Object(r.b)(this,["kdtId"])},methods:{onItemClick(){this.$emit("item-click",this.item)}},ud:!0},d=i("9ZMt");e.default=d.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js");$gwx63_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_89 || [];
function gz$gwx63_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'取消'])
Z([3,'c1952a'])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'cancel',[[8],'en',[1,'onClose']]]])
Z([1,true])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z([a,[[2,'?:'],[1,true],[1,'c82c06'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'headerOpts']],[3,'alignLeft']]]],[1,'c6b95c'],[1,'']]])
Z([[6],[[7],[3,'headerOpts']],[3,'iconProps']])
Z(z[0])
Z([[6],[[6],[[7],[3,'headerOpts']],[3,'iconProps']],[3,'color']])
Z([3,'fa56a'])
Z([[6],[[6],[[7],[3,'headerOpts']],[3,'iconProps']],[3,'name']])
Z([[6],[[6],[[7],[3,'headerOpts']],[3,'iconProps']],[3,'size']])
Z([[6],[[7],[3,'headerOpts']],[3,'preText']])
Z([[6],[[7],[3,'headerOpts']],[3,'subText']])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'headerOpts']],[3,'hasLogin']],[1,false]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b0-24']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-6']]])
Z([[4],[[5],[1,'mobile']]])
Z(z[0])
Z(z[1])
Z([3,'a133f'])
Z([[8],'next',[[8],'en',[1,'toLink']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z(z[0])
Z([3,'#979797'])
Z([3,'c4a69'])
Z([3,'arrow'])
Z([3,'12px'])
Z([[2,'&&'],[[6],[[7],[3,'headerOpts']],[3,'hasLogin']],[[6],[[7],[3,'headerOpts']],[3,'linkText']]])
Z(z[1])
Z(z[24])
Z([[8],'tap',[[8],'en',[1,'toLink']]])
Z(z[0])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z([3,'item'])
Z([[7],[3,'topActions']])
Z([3,'i'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b0-24']]]]]],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-6']]]]]])
Z([3,'0'])
Z([[6],[[7],[3,'i']],[1,1]])
Z(z[0])
Z(z[1])
Z([[8],'itemClick',[[8],'en',[1,'onItemClick']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'i']],[1,0]])
Z([[6],[[7],[3,'bottomActions']],[3,'length']])
Z(z[42])
Z([[7],[3,'bottomActions']])
Z(z[44])
Z(z[45])
Z(z[46])
Z(z[47])
Z(z[0])
Z(z[1])
Z(z[50])
Z(z[51])
Z(z[52])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_89=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_89_1()
var oLR=_mz(z,'c',['bind:_init',0,'bind:cancel',1,'bind:close',1,'cancelText',2,'class',3,'data-t',4,'round',5,'show',6],[],e,s,gg)
var cMR=_v()
_(oLR,cMR)
if(_oz(z,8,e,s,gg)){cMR.wxVkey=1
var oNR=_n('view')
var aPR=_n('view')
_rz(z,aPR,'class',9,e,s,gg)
var tQR=_v()
_(aPR,tQR)
if(_oz(z,10,e,s,gg)){tQR.wxVkey=1
var oVR=_mz(z,'d',['bind:_init',11,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(tQR,oVR)
}
var eRR=_v()
_(aPR,eRR)
if(_oz(z,16,e,s,gg)){eRR.wxVkey=1
}
var bSR=_v()
_(aPR,bSR)
if(_oz(z,17,e,s,gg)){bSR.wxVkey=1
}
var oTR=_v()
_(aPR,oTR)
if(_oz(z,19,e,s,gg)){oTR.wxVkey=1
var fWR=_v()
_(oTR,fWR)
if(_oz(z,20,e,s,gg)){fWR.wxVkey=1
var cXR=_mz(z,'b',['authTypeList',21,'bind:_init',1,'bind:next',2,'class',3,'data-t',4,'kdtId',5,'rmId',6],[],e,s,gg)
var hYR=_mz(z,'d',['bind:_init',28,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(cXR,hYR)
_(fWR,cXR)
}
fWR.wxXCkey=1
fWR.wxXCkey=3
}
var xUR=_v()
_(aPR,xUR)
if(_oz(z,33,e,s,gg)){xUR.wxVkey=1
var oZR=_mz(z,'view',['bind:tap',34,'class',1,'data-t',2],[],e,s,gg)
var c1R=_mz(z,'d',['bind:_init',37,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(oZR,c1R)
_(xUR,oZR)
}
tQR.wxXCkey=1
tQR.wxXCkey=3
eRR.wxXCkey=1
bSR.wxXCkey=1
oTR.wxXCkey=1
oTR.wxXCkey=3
xUR.wxXCkey=1
xUR.wxXCkey=3
_(oNR,aPR)
var o2R=_v()
_(oNR,o2R)
var l3R=function(t5R,a4R,e6R,gg){
var o8R=_v()
_(e6R,o8R)
var x9R=function(fAS,o0R,cBS,gg){
var oDS=_v()
_(cBS,oDS)
if(_oz(z,47,fAS,o0R,gg)){oDS.wxVkey=1
var cES=_mz(z,'a',['bind:_init',48,'bind:item-click',1,'data-t',2,'item',3,'rmId',4],[],fAS,o0R,gg)
_(oDS,cES)
}
oDS.wxXCkey=1
oDS.wxXCkey=3
return cBS
}
o8R.wxXCkey=4
_2z(z,45,x9R,t5R,a4R,gg,o8R,'i','index','0')
return e6R
}
o2R.wxXCkey=4
_2z(z,43,l3R,e,s,gg,o2R,'item','index','')
var lOR=_v()
_(oNR,lOR)
if(_oz(z,53,e,s,gg)){lOR.wxVkey=1
var oFS=_v()
_(lOR,oFS)
var lGS=function(tIS,aHS,eJS,gg){
var oLS=_v()
_(eJS,oLS)
var xMS=function(fOS,oNS,cPS,gg){
var oRS=_v()
_(cPS,oRS)
if(_oz(z,59,fOS,oNS,gg)){oRS.wxVkey=1
var cSS=_mz(z,'a',['bind:_init',60,'bind:item-click',1,'data-t',2,'item',3,'rmId',4],[],fOS,oNS,gg)
_(oRS,cSS)
}
oRS.wxXCkey=1
oRS.wxXCkey=3
return cPS
}
oLS.wxXCkey=4
_2z(z,57,xMS,tIS,aHS,gg,oLS,'i','index','0')
return eJS
}
oFS.wxXCkey=4
_2z(z,55,lGS,e,s,gg,oFS,'item','index','')
}
lOR.wxXCkey=1
lOR.wxXCkey=3
_(cMR,oNR)
}
cMR.wxXCkey=1
cMR.wxXCkey=3
_(r,oLR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'] = [$gwx63_XC_89, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'] = $gwx63_XC_89( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js";define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("23nl",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"23nl":function(t,e,s){s.r(e);var i=s("Fcif"),o=s("bzce"),a=s("YeA1"),n={props:{show:Boolean,opts:Object,platform:String,kdtId:Number},data:()=>({showComp:!1,actions:[],isAppSdk:!1}),computed:{headerOpts(){var{text:t=""}=this.opts;return Object(i.a)({},this.opts,{text:t||"立即分享给好友"})},actionsLen(){return this.actions.length},topActions(){return this.actionsLen>5?this.actions.slice(0,3):this.actions},bottomActions(){return this.actionsLen>5?this.actions.slice(0,this.actionsLen):[]}},watch:{show(t){t&&(this.showComp=!0)}},created(){this.getAppSdk()},methods:{onItemClick(t){this.$emit("share-item-click",t)},onClose(){this.$emit("close")},toLink(){var{link:t}=this.opts;t&&Object(a.a)().dmc.navigate(t.pageName,t.query)},getActions(){var t=o.a.map(t=>{var e={};return"native"===t.type&&o.b[this.platform]&&(e=Object(i.a)({},o.b[this.platform])),Object(i.a)({},t,e)});"ttapp"===this.platform&&(t=t.filter(t=>"poster"!==t.type)),this.ctx.process.invokePipe("setShareActions",t).then(t=>{this.actions=t})},getAppSdk(){var t,e;((null==(t=this.ctx)||null==(e=t.lambdas)?void 0:e.getAuthType)||Promise.resolve.bind(Promise))().then(t=>{"appsdk"===t&&(this.isAppSdk=!0),this.getActions()}).catch(()=>{this.getActions()})}},ud:!0},r=s("9ZMt");e.default=r.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js");$gwx63_XC_90=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_90 || [];
function gz$gwx63_XC_90_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_90_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_90_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_90_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-block'])
Z([3,'i'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b0-24']]]]]],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'==='],[[7],[3,'rmId']],[1,'b33-6']]]]]])
Z([3,'0'])
Z([[6],[[7],[3,'i']],[1,1]])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[6])
Z([[9],[[8],'shareItemClick',[[8],'en',[1,'onItemClick']]],[[8],'close',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'popOpts']])
Z([[7],[3,'platform']])
Z([[6],[[7],[3,'i']],[1,0]])
Z([[7],[3,'sharePopup']])
Z([[7],[3,'alias']])
Z(z[5])
Z(z[6])
Z([[8],'close',[[8],'en',[1,'onClosePoster']]])
Z([[7],[3,'isShareStyle']])
Z([[7],[3,'isWxShareImg']])
Z(z[9])
Z([[7],[3,'needAddVideoIcon']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'rootKdtId']])
Z([[7],[3,'shareQuery']])
Z([[7],[3,'showPoster']])
Z(z[5])
Z(z[6])
Z([[8],'close',[[8],'en',[1,'onCloseGuide']]])
Z([[7],[3,'showGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_90_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_90_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_90=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_90=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_90_1()
var lUS=_n('view')
_rz(z,lUS,'class',0,e,s,gg)
var aVS=_v()
_(lUS,aVS)
var tWS=function(bYS,eXS,oZS,gg){
var o2S=_v()
_(oZS,o2S)
if(_oz(z,4,bYS,eXS,gg)){o2S.wxVkey=1
var f3S=_mz(z,'a',['bind:_init',5,'bind:close',1,'bind:share-item-click',2,'data-t',3,'kdtId',4,'opts',5,'platform',6,'rmId',7,'show',8],[],bYS,eXS,gg)
_(o2S,f3S)
}
o2S.wxXCkey=1
o2S.wxXCkey=3
return oZS
}
aVS.wxXCkey=4
_2z(z,2,tWS,e,s,gg,aVS,'i','index','0')
var c4S=_mz(z,'b',['alias',14,'bind:_init',1,'bind:close',2,'data-t',3,'isShareStyle',4,'isWxShareImg',5,'kdtId',6,'needAddVideoIcon',7,'offlineId',8,'rootKdtId',9,'shareQuery',10,'show',11],[],e,s,gg)
_(lUS,c4S)
var h5S=_mz(z,'c',['bind:_init',26,'bind:close',1,'data-t',2,'show',3],[],e,s,gg)
_(lUS,h5S)
_(r,lUS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_90";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_90();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'] = [$gwx63_XC_90, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'] = $gwx63_XC_90( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js";define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("TUHH",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{IORD:function(e,t,s){var a=s("9ZMt"),i=s("HbRL"),o=s("MLLI"),r=s("0hwI");t.a=()=>new Promise((e,t)=>{try{!function(){var{SDKVersion:e}=Object(o.b)();return Object(i.a)(e,"3.2.5")>=0&&!!a.default.$native.showShareImageMenu}()?e(!1):r.a.get({url:"/wscshop/showcase/share/useWxImageShare.json",data:s}).then(t=>{e(t)}).catch(()=>{e(!1)})}catch(e){t(e)}var s})},TUHH:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("Q56H"),o=s("AGZf"),r=s("mztD"),h=s("lgMb"),d=s("FSSn"),n=s("w2Y9"),c=s.n(n),p=s("mQXz"),l=s.n(p),u=s("YeA1"),g=s("9ZMt"),y=s("ONqW"),f=s("NHEX"),m=s.n(f),v=s("Hb1V"),I=s("fSjc"),b=s("XKO5"),S=s("IORD"),O=s("c2Og"),j={name:"share-block",props:{reset:Boolean},data:()=>({kdtId:0,offlineId:0,showPoster:!1,sharePopup:!1,showGuide:!1,shareQuery:{is_share:1,shopAutoEnter:1},popOpts:{},isShareStyle:!1,hasVideo:!1,isWxShareImg:!1,isReservation:!1}),logicData:()=>({goods:{},shopMetaInfo:{},goodsPriceInfo:{},env:{},shopConfig:{},shareGoodsId:0,isAppSdk:!1,hasWxshareRes:!1}),computed:{alias(){return this.goods.alias},rootKdtId(){return this.shopMetaInfo.rootKdtId},platform(){return this.env.platform},needAddVideoIcon(){return this.isShareStyle&&this.hasVideo}},watch:{goods(e,t){t.alias&&e.alias!==t.alias&&(this.copyText=""),this.setIsVideo(),this.setGoodsShareData()},shopConfig(){this.isShareStyle=1===this.shopConfig.goodsSharePageStyle},kdtId(){this.setGoodsShareData()},offlineId(){this.offlineId&&(this.shareQuery.oid=this.offlineId,this.setGoodsShareData())},goodsPriceInfo(e){Object(v.a)({goods:this.goods,price:e.price,shareData:this.ctx.data.shareData,platform:this.env.platform})},showPoster(e){this.toggleBodyLocked(e)}},created(){var e=this.ctx.logger.getLogParams();this.shareQuery.dc_ps=m()(e,"context.dc_ps",""),this.shareQuery.from_uuid=m()(e,"user.uuid",""),this.ctx.env.getQueryAsync().then(e=>{var t="";try{var s=getApp(),{yzUserId:a}=s.getToken()||{};t=a}catch(e){}null!=e&&e.from_params&&t&&(this.shareQuery.guide_second_sharer_id=t),this.isReservation="tableBooking"===e.type}),this.initListener()},destroyed(){},methods:{initListener(){var e=this;Object(u.b)(this,["kdtId","goods","offlineId","shopMetaInfo","goodsPriceInfo","env","shopConfig"]),Object(u.b)(this,{seActivity:e=>this.initShareBenefit(e),shopConfig:e=>{this.isShareStyle=1===e.goodsSharePageStyle}}),Object(u.d)(this,{"share:item":e=>{"poster"===e&&(this.showPoster=!0)},"share:show":()=>{this.sharePopup=!0,this.isReservation?this.setReservationCopyText():(this.setCopyText(),this.hasWxshareRes||(this.hasWxshareRes=!0,Object(S.a)({kdtId:this.kdtId}).then(function(t){void 0===t&&(t=!1),e.isWxShareImg=t})))},"share:query":e=>{this.shareQuery=Object(a.a)({},this.shareQuery,e),this.setGoodsShareData()},"share:setPageShareParams":e=>{this.setCloudPageShareParams(e)},"share:pop":e=>{this.popOpts=e},"share:optionMenu":e=>{},goodsSetupInit:e=>{this.onGoodsInit(e)},updateShareData:e=>{this.ctx.data.shareData=e}})},setIsVideo(){this.goods.video&&this.goods.video.videoUrl||this.goods.explainVideo&&this.goods.explainVideo.videoUrl?this.hasVideo=!0:this.hasVideo=!1},onItemClick(e){if("native"===e.type)return Object(y.a)().log({et:"click",ei:"goods_sharefriend",en:"点击分享给好友",si:""}),void this.onClose();if("copy"===e.type)return Object(y.a)().log({et:"click",ei:"share",en:"复制链接"}),this.doCopyText();if("poster"===e.type){var t;if(Object(y.a)().log({et:"click",ei:"goods_photo",en:"点击生成海报",params:{isWxShareImg:this.isWxShareImg}}),this.isReservation)null==(t=getApp().globalData)||t.eventBusPoster();else this.showPoster=!0;this.onClose()}},onClose(){this.ctx.event.emit("share:close"),this.sharePopup=!1},onClosePoster(){this.showPoster=!1},setCloudPageShareParams(e){void 0===e&&(e={});var t=Object(a.a)({},this.ctx.data.shareData||{},e,{path:e.url});this.setWeappShareInfo(t)},setGoodsShareData(){var{title:e,subTitle:t,picture:s="",alias:i,pictureWithVideoIcon:o}=this.goods,{path:r}=this.goods;if(this.kdtId&&e&&i){var h;r||(r=this.getSharePath()),h={title:e,desc:t,path:c.a.add(this.isShareStyle?Object(v.c)(r):r,this.shareQuery),imageUrl:o||s};var d=Object(a.a)({},c.a.getAll(h.path),this.shareQuery,{alias:i,kdtId:this.kdtId,offlineId:this.offlineId,videoIconPicture:o||""});this.setWeappShareInfo(h),this.fetchShareCard(d)}},getWeappShareCard(e){return Object(v.d)(e,this.params,v.b)?new Promise(e=>{e(this.weappCardResult)}):(this.params=e,Object(d.d)(e))},setWeappShareInfo(e){this.ctx.data.shareData=e,this.ctx.process.invokePipe("setShareInfo",e).then(e=>{e.path=c.a.remove(e.path,"oid"),this.ctx.data.shareData=e})},fetchShareCard(e){var{title:t,subTitle:s,picture:i,id:o}=this.goods,{path:h}=this.goods;this.getWeappShareCard(e).then(d=>{if(d){var{shareTitle:n,alg:p="",imgUrl:l,share_from:u="",cardImage:g}=d;this.params=e,this.weappCardResult=d;var y=l,f={};try{({imageUrl:y,cardImageQuery:f}=this.getShareImage(l,i,o,g))}catch(e){var m;null==(m=this.ctx.hummer)||m.capture("小程序分享卡片图解析异常",e)}h||(h=this.getSharePath());var I={title:n||t,desc:s,imageUrl:Object(r.a)(y,"!large.png",{toWebp:!1})||i,path:c.a.add(this.isShareStyle?Object(v.c)(h):h,Object(a.a)({},this.shareQuery,f,{alg:p,share_from:u}))};this.setWeappShareInfo(I)}})},onGoodsInit(e){var t,s,a=null==e||null==(t=e.goodsData)||null==(s=t.goods)?void 0:s.id;this.logWeappGoodsLoad(a)},logWeappGoodsLoad(e){this.ctx.env.getQueryAsync().then(t=>{Object(y.a)().log({et:"click",ei:"goods_share_click_load",en:"商品详情分享点击加载",pt:"g",pi:e,params:Object(a.a)({},Object(b.a)(t),{goods_id:e})})})},getShareImage:(e,t,s,a)=>({imageUrl:Object(I.b)(e,t,s,a),cardImageQuery:Object(I.a)(a)}),setReservationCopyText(){var[e]=getCurrentPages(),{kdt_id:t,pageId:s}=e.options;Object(d.b)({id:s,kdtId:t,type:4,path:c.a.add(e.route,e.options)}).then(e=>{this.copyText=null==e?void 0:e[0]})},doCopyText(){var{copyText:e}=this;if(e)return this.setCopyTextToClip();this.setCopyText().then(()=>{this.setCopyTextToClip()}).catch(e=>{Object(h.b)(e,{message:" 链接获取失败，请稍后重试"})})},setCopyText(){return new Promise((e,t)=>{if(this.copyText)return e();if(this.isRequesting)return t();this.isRequesting=!0;var{activityId:s,activityType:i,type:o,umpAlias:r,umpType:h,sl:n,ump_type:c,ump_alias:p}=this.$getPageQuery(),{title:l,alias:u,id:g}=this.goods,y=Object(a.a)({alias:u,goodsId:g,type:this.isShareStyle?"share_goods":"new_goods",activityId:s,activityType:(()=>{if("helpcut"===o)return"helpCut";var e=o||i;return["share_goods","new_goods"].includes(e)?"":e})(),ump_alias:r||p,ump_type:h||c,sl:n},this.shareQuery),f=Object.keys(y).reduce((e,t)=>(y[t]&&(e[t]=y[t]),e),{});return Object(d.a)(f).then(t=>(this.copyText="【"+l+"】"+(null==t?void 0:t.shortLink),this.isRequesting=!1,e())).catch(e=>(this.isRequesting=!1,t(e)))})},setCopyTextToClip(){Object(i.b)(this.copyText).then(()=>{this.onClose()}).catch(()=>{Object(o.a)({message:"复制失败",position:"bottom"})})},onCloseGuide(){this.showGuide=!1},toggleBodyLocked(e){this.ctx.event.emit("page-container:scrollLocked",e)},initShareBenefit(e){if(e){var{activityAlias:t}=e;Object(O.a)({activityAlias:t,kdtId:this.kdtId}).then(e=>{var{alias:t}=e;this.shareQuery=Object(a.a)({},this.shareQuery,{shareTag:t}),this.setGoodsShareData()}),this.ctx.lambdas.hasLogin().then(t=>{this.popOpts=Object(O.b)({seActivity:e,hasLogin:t,kdtId:this.kdtId,alias:this.alias})})}},getSharePath(){var e=this.$getPageQuery(),t="/"+this.$getPageRoute();return c.a.add(t,l()(e,["access_token","app_id","prefetchKey"]))}},ud:!0};t.default=g.default.component(j)},XKO5:function(e,t,s){function a(e){return /^\d+$/.test(""+e)}function i(e){var t,{share_from:s,card_type:i,img_ps:o}=e||{},[r,h]=(t=decodeURIComponent(o||""))&&"string"==typeof t?t.split("|").map(e=>e.split(",").filter(e=>a(e)).map(e=>+e)):[];return{share_from:s,card_type:a(i)?+i:void 0,img_process_types:r,img_process_sub_types:h}}s.d(t,"b",function(){return a}),s.d(t,"a",function(){return i})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js");$gwx63_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_91 || [];
function gz$gwx63_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'d02f1'])
Z([[8],'tap',[[8],'en',[1,'togglePop']]])
Z([3,'_tic'])
Z(z[0])
Z([3,'c8fcd0'])
Z([[8],'close',[[8],'en',[1,'togglePop']]])
Z([1,true])
Z([3,'bottom'])
Z(z[7])
Z(z[7])
Z([[7],[3,'showPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_91=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_91_1()
var c7S=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var o8S=_mz(z,'a',['bind:_init',3,'bind:close',1,'customClass',2,'data-t',3,'lockScroll',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
_(c7S,o8S)
_(r,c7S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'] = [$gwx63_XC_91, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'] = $gwx63_XC_91( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("mWKu",Object.assign({},require("~/v.js").modules,{mWKu:function(e,t,o){o.r(t);var s={props:{benefitDesc:Object},data:()=>({showPop:!1}),methods:{togglePop(){this.showPop=!this.showPop}},ud:!0},r=o("9ZMt");t.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js");$gwx63_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_92 || [];
function gz$gwx63_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shopAddress']])
Z([3,'_tic'])
Z([3,'c61ba5-icon'])
Z([3,'#999'])
Z([3,'location-o'])
Z([3,'13px'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_92=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_92_1()
var a0S=_v()
_(r,a0S)
if(_oz(z,0,e,s,gg)){a0S.wxVkey=1
var tAT=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(a0S,tAT)
}
a0S.wxXCkey=1
a0S.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'] = [$gwx63_XC_92, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'] = $gwx63_XC_92( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("nnbQ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{nnbQ:function(t,e,s){s.r(e);var i=s("noo5"),r=s("YeA1"),o={props:{multistore:Object,retail:Object,shopConfig:Object,kdtId:Number,physicalStores:Object},computed:{shopAddress(){var{id:t,address:e,asyncGetLocationFinished:s}=this.multistore||{},{distance:r,hideStore:o}=this.multistore,d="";return o||!t?"":(r&&s&&(d=Object(i.formatDistance)(r)),e&&(d+=" "+e),d)},multiStoreName(){return this.multistore.id&&!this.retail.address?"其他分店":"线下门店"},showMultiStoreInfo(){var{shopConfig:{hasPhysicalStore:t},multistore:{id:e,openMultiStoreSwitch:s,hideStore:i},physicalStores:r}=this;return!((null==r?void 0:r.shopCount)>0)&&(e?!i&&s:t)}},methods:{gotoPage(){var{id:t}=this.multistore,e=this.retail.addrNess,s=t&&!e?"MultistoreIndex":"PhysicalStoreIndex";Object(r.a)().dmc.navigate(s,{kdt_id:this.kdtId})}},ud:!0},d=s("9ZMt");e.default=d.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js");$gwx63_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_93 || [];
function gz$gwx63_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'osp'])
Z([[8],'close',[[8],'en',[1,'handleCloseModal']]])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z(z[5])
Z(z[0])
Z([[7],[3,'multistore']])
Z([[7],[3,'shopConfig']])
Z([[7],[3,'shopInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_93=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_93_1()
var bCT=_mz(z,'a',['bind:_init',0,'bind:close',1,'customClass',1,'data-t',2,'position',3,'show',4],[],e,s,gg)
var oDT=_v()
_(bCT,oDT)
if(_oz(z,6,e,s,gg)){oDT.wxVkey=1
var xET=_mz(z,'b',['bind:_init',7,'multistore',1,'shopConfig',2,'shopInfo',3],[],e,s,gg)
_(oDT,xET)
}
oDT.wxXCkey=1
oDT.wxXCkey=3
_(r,bCT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'] = [$gwx63_XC_93, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'] = $gwx63_XC_93( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("csAp",Object.assign({},require("~/v.js").modules,{csAp:function(e,o,s){s.r(o);var t={name:"old-shop-pop",props:{show:Boolean,shopInfo:Object,shopConfig:Object,multistore:Object,oldShopDesc:Object},computed:{oldShopYears(){return this.shopConfig.shopOperateDurationYears||0},badgeClass(){return"osp__header-badge--"+this.oldShopYears}},methods:{handleCloseModal(){this.$emit("close")}},ud:!0},r=s("9ZMt");o.default=r.default.component(t)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js");$gwx63_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_94 || [];
function gz$gwx63_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_94=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_94_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'] = [$gwx63_XC_94, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'] = $gwx63_XC_94( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("gTAd",Object.assign({},require("~/v.js").modules,{gTAd:function(e,t,o){o.r(t);var l=o("ONqW"),c=o("YeA1"),r={props:{shopMpInfo:Object,multistore:Object,kdtId:Number,isIconInBottom:{type:Boolean,default:!1},spm:{type:String,default:""}},computed:{},methods:{followShop(){Object(l.a)().log({et:"click",ei:"seller_follow",en:"点击关注店铺"}),this.$emit("follow-shop")},clickShopBtn(){Object(l.a)().log({et:"click",ei:"seller_enter",en:"点击进店逛逛"});Object(c.a)().dmc.switchTab("Home",{})}},ud:!0},s=o("9ZMt");t.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js");$gwx63_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_95 || [];
function gz$gwx63_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopInfo']],[3,'logo']])
Z([3,'a9fd7'])
Z([[7],[3,'customStyle']])
Z([3,'a6896'])
Z([3,'right'])
Z([3,'shop-tags'])
Z([3,'bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_95=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_95_1()
var cHT=_v()
_(r,cHT)
if(_oz(z,0,e,s,gg)){cHT.wxVkey=1
var hIT=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oJT=_n('view')
_rz(z,oJT,'class',3,e,s,gg)
var cKT=_n('slot')
_rz(z,cKT,'name',4,e,s,gg)
_(oJT,cKT)
var oLT=_n('slot')
_rz(z,oLT,'name',5,e,s,gg)
_(oJT,oLT)
_(hIT,oJT)
var lMT=_n('slot')
_rz(z,lMT,'name',6,e,s,gg)
_(hIT,lMT)
_(cHT,hIT)
}
cHT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'] = [$gwx63_XC_95, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'] = $gwx63_XC_95( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("BJ1B",Object.assign({},require("~/v.js").modules,{BJ1B:function(o,e,t){t.r(e);var i=t("ONqW"),l=t("YeA1"),s={props:{shopInfo:{type:Object,default:()=>({})},shopConfig:Object,multistore:Object,customStyle:String,showOldShopBadge:Boolean,themeVars:String,goodsDetailLogoUrl:String},computed:{shopName(){var o=this.shopInfo.name,{name:e,hideStore:t}=this.multistore;return t?o:e||o},goodShopLogo(){var o;return this.goodsDetailLogoUrl||(null==(o=this.shopInfo)?void 0:o.logo)}},methods:{gotoShop(){Object(l.a)().dmc.switchTab("Home",{})},gotoShopInfo(){Object(l.a)().dmc.navigate("ShopInfo",{kdt_id:this.shopInfo.kdtId})},followShop(){Object(i.a)().log({et:"click",ei:"seller_follow",en:"点击关注店铺"}),this.$emit("follow-shop")},clickShopLogo(){Object(i.a)().log({et:"click",ei:"seller_pic",en:"点击店铺头像"}),this.gotoShop()},clickShopBtn(){Object(i.a)().log({et:"click",ei:"seller_enter",en:"点击进店逛逛"}),this.gotoShop()}},ud:!0},r=t("9ZMt");e.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js");$gwx63_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_96 || [];
function gz$gwx63_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideBlock']]])
Z([3,'c656af'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([[7],[3,'publicBenefitStyle']])
Z([[7],[3,'goodsDetailLogoUrl']])
Z([[7],[3,'multistore']])
Z([[7],[3,'shopConfig']])
Z([[7],[3,'shopInfo']])
Z([[7],[3,'showOldShopBadge']])
Z([[7],[3,'theme']])
Z(z[2])
Z([[7],[3,'showPublicBenefit']])
Z([3,'right'])
Z(z[12])
Z([[6],[[7],[3,'staticConfig']],[3,'benefitDesc']])
Z(z[3])
Z(z[3])
Z([3,'_p'])
Z([[8],'followShop',[[8],'en',[1,'followShop']]])
Z(z[12])
Z([[6],[[7],[3,'shopInfo']],[3,'kdtId']])
Z(z[6])
Z([[7],[3,'shopMpInfo']])
Z([[2,'?:'],[[7],[3,'showPublicBenefit']],[1,'bottom'],[1,'right']])
Z([[7],[3,'spm']])
Z([[7],[3,'existsTags']])
Z([3,'shop-tags'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-7']])
Z(z[3])
Z(z[21])
Z([[7],[3,'rmId']])
Z([[7],[3,'showShopBrandTag']])
Z([[7],[3,'showShopOfficialTag']])
Z(z[18])
Z([[8],'tap',[[8],'en',[1,'toggleOldShop']]])
Z([3,'tags'])
Z(z[9])
Z(z[3])
Z(z[18])
Z([[8],'close',[[8],'en',[1,'toggleOldShop']]])
Z(z[6])
Z([[6],[[7],[3,'staticConfig']],[3,'oldShopDesc']])
Z(z[7])
Z(z[8])
Z([[7],[3,'showOldShopPop']])
Z(z[3])
Z(z[21])
Z(z[6])
Z([[7],[3,'physicalStores']])
Z([[7],[3,'retail']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_96=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_96_1()
var tOT=_v()
_(r,tOT)
if(_oz(z,0,e,s,gg)){tOT.wxVkey=1
var ePT=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var bQT=_mz(z,'b',['bind:_init',3,'customStyle',1,'goodsDetailLogoUrl',2,'multistore',3,'shopConfig',4,'shopInfo',5,'showOldShopBadge',6,'theme',7,'themeVars',8],[],e,s,gg)
var oRT=_v()
_(bQT,oRT)
if(_oz(z,12,e,s,gg)){oRT.wxVkey=1
var oTT=_n('view')
_rz(z,oTT,'slot',13,e,s,gg)
var fUT=_v()
_(oTT,fUT)
if(_oz(z,14,e,s,gg)){fUT.wxVkey=1
var cVT=_mz(z,'e',['benefitDesc',15,'bind:_init',1],[],e,s,gg)
_(fUT,cVT)
}
fUT.wxXCkey=1
fUT.wxXCkey=3
_(oRT,oTT)
}
var hWT=_mz(z,'d',['bind:_init',17,'bind:follow-shop',1,'data-t',2,'isIconInBottom',3,'kdtId',4,'multistore',5,'shopMpInfo',6,'slot',7,'spm',8],[],e,s,gg)
_(bQT,hWT)
var xST=_v()
_(bQT,xST)
if(_oz(z,26,e,s,gg)){xST.wxVkey=1
var oXT=_n('view')
_rz(z,oXT,'slot',27,e,s,gg)
var cYT=_v()
_(oXT,cYT)
if(_oz(z,28,e,s,gg)){cYT.wxVkey=1
var oZT=_mz(z,'a',['bind:_init',29,'kdtId',1,'rmId',2,'showShopBrandTag',3,'showShopOfficialTag',4],[],e,s,gg)
var l1T=_mz(z,'view',['bind:tap',34,'data-t',1,'slot',2],[],e,s,gg)
var a2T=_v()
_(l1T,a2T)
if(_oz(z,37,e,s,gg)){a2T.wxVkey=1
}
a2T.wxXCkey=1
_(oZT,l1T)
_(cYT,oZT)
}
cYT.wxXCkey=1
cYT.wxXCkey=3
_(xST,oXT)
}
oRT.wxXCkey=1
oRT.wxXCkey=3
xST.wxXCkey=1
xST.wxXCkey=3
_(ePT,bQT)
var t3T=_mz(z,'f',['bind:_init',38,'bind:close',1,'data-t',2,'multistore',3,'oldShopDesc',4,'shopConfig',5,'shopInfo',6,'show',7],[],e,s,gg)
_(ePT,t3T)
var e4T=_mz(z,'c',['bind:_init',46,'kdtId',1,'multistore',2,'physicalStores',3,'retail',4,'shopConfig',5],[],e,s,gg)
_(ePT,e4T)
_(tOT,ePT)
}
tOT.wxXCkey=1
tOT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'] = [$gwx63_XC_96, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'] = $gwx63_XC_96( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("WFKb",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{WFKb:function(o,e,t){t.r(e);var s=t("YeA1"),i=t("ONqW"),h=t("KEq0"),a=t.n(h),p=t("9ZMt"),r=t("zGtj"),l={name:"shop-block",props:{placeholder:String,cloudConfig:{type:Object,default:()=>({})}},data(){var{theme:o="",themeCSS:e="",pageStyleCSS:t="",alias:s="",shopMpInfo:i={},goodsBaseInfo:h={},shopConfig:a={},multistore:r={},openAppConfig:l={},physicalStores:n={},staticConfig:g={},retail:d={}}=p.default.getGlobal("GOODS_DATA")||{};return{goodsBaseInfo:h,shopConfig:a,multistore:r,theme:o,themeCSS:e,pageStyleCSS:t,shopMpInfo:i,retail:d,openAppConfig:l,alias:s,physicalStores:n,staticConfig:g,showOldShopPop:!1,spm:"",showShopBrandTag:!1,showShopOfficialTag:!1,showOldShopBadge:!1,goodsDetailLogoUrl:""}},logicData(){var{shopBaseInfo:o={}}=p.default.getGlobal("GOODS_DATA")||{};return{shopBaseInfo:o}},computed:{shopBgStyle(){return this.cloudConfig.shopBgColor?"background: "+this.cloudConfig.shopBgColor:""},existsTags(){return this.showOldShopBadge||this.showShopBrandTag||this.showShopOfficialTag},themeVars(){return this.themeCSS+this.pageStyleCSS},hideBlock(){var o,e;return!(null==(o=this.openAppConfig)||null==(e=o.appConfig)||!e.hide_shop_link)||!this.goodsBaseInfo.showGoodsShopSign},showPublicBenefit(){return!!Number(this.shopConfig.publicWelfareShopSwitch)},shopInfo(){var{shopBaseInfo:o}=this;return{name:o.name,kdtId:o.kdtId,logo:o.logo}},oldShopImage(){var{shopOperateDurationYears:o=0}=this.shopConfig;o&&o>=20&&(o=20);var e=this.staticConfig.YEAR_TAG;if(!e)return{src:"",width:0};var t=e[o];return{src:t?a()(t.src,"!300x0.jpg"):"",width:t?t.width:0}},actHaiGouIcon(){var{actHaiGouIcon:o}=this.shopConfig,e=Number(o),t=this.staticConfig.ACTHAI_GOU_ICON;return t&&e?a()(t[e],"!100x0.jpg"):""},publicBenefitStyle(){return this.showPublicBenefit?"padding: 12px 0 12px 12px;border-radius: 7px;background: #fff;box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.03);":""}},watch:{showPublicBenefit(o){o&&Object(i.a)().log({et:"view",ei:"view_public_benefit",en:"有赞公益曝光"})}},created(){var o;this.spm=null==(o=this.ctx.logger)?void 0:o.getSpm(),Object(s.e)(this,{toggleOldShop:this.toggleOldShop}),Object(s.b)(this,["goodsBaseInfo","shopBaseInfo","multistore","theme","themeCSS","pageStyleCSS","shopMpInfo","retail","alias","physicalStores","staticConfig","openAppConfig"]),Object(s.b)(this,{shopConfigs:o=>{this.goodsDetailLogoUrl=(null==o?void 0:o.goods_detail_logo_url)||""}}),Object(s.b)(this,{shopConfig:o=>{this.shopConfig=o;var{brandCertType:e=0,principalCertType:t=0,shopOperateDurationTagSwitch:s=0,shopOperateDurationYears:i=0}=this.shopConfig,{FLAGSHIP:h,EXCLUSIVE:a,BOUTIQUE:p,SHOPPING:l,CHAIN:n}=r.a;this.showShopOfficialTag=2===t||5===t,this.showOldShopBadge=i>0&&1==+s,this.showShopBrandTag=-1!==[h,a,p,l,n].indexOf(e),this.ctx.cloud.emit("onShopTagsChange",{showShopOfficialTag:this.showShopOfficialTag,showOldShopBadge:this.showOldShopBadge,showShopBrandTag:this.showShopBrandTag,shopOperateDurationYears:i})}})},methods:{followShop(){this.ctx.event.emit("follow:show")},toggleOldShop(){this.showOldShopPop=!this.showOldShopPop}},ud:!0};e.default=p.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js");$gwx63_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_97 || [];
function gz$gwx63_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c627fc'])
Z([[7],[3,'showShopBrandTag']])
Z([[7],[3,'showShopOfficialTag']])
Z([3,'tags'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_97=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_97_1()
var o6T=_n('view')
_rz(z,o6T,'class',0,e,s,gg)
var x7T=_v()
_(o6T,x7T)
if(_oz(z,1,e,s,gg)){x7T.wxVkey=1
}
var o8T=_v()
_(o6T,o8T)
if(_oz(z,2,e,s,gg)){o8T.wxVkey=1
}
var f9T=_n('slot')
_rz(z,f9T,'name',3,e,s,gg)
_(o6T,f9T)
x7T.wxXCkey=1
o8T.wxXCkey=1
_(r,o6T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'] = [$gwx63_XC_97, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'] = $gwx63_XC_97( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js";define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Bnfa",Object.assign({},require("~/v.js").modules,{Bnfa:function(o,t,a){a.r(t);var e=a("YeA1"),n={name:"shop-tags",props:{showShopBrandTag:Boolean,showShopOfficialTag:Boolean,kdtId:String},computed:{},methods:{gotoShopInfo(){Object(e.a)().dmc.navigate("ShopInfo",{kdt_id:this.kdtId})}},ud:!0},d=a("9ZMt");t.default=d.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js");$gwx63_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_98 || [];
function gz$gwx63_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_98=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_98_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'] = [$gwx63_XC_98, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'] = $gwx63_XC_98( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js";define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("VRaI",Object.assign({},require("~/v.js").modules,{VRaI:function(e,r,a){a.r(r);var t=a("9ZMt");r.default=t.default.component({name:"trade-records-header",ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js");$gwx63_XC_99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_99 || [];
function gz$gwx63_XC_99_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_99_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_99_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_99_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'bb4ee'])
Z([3,'list'])
Z([[8],'load',[[8],'en',[1,'getList']]])
Z([[7],[3,'error']])
Z([3,'请求失败，点击重新加载'])
Z([[7],[3,'finished']])
Z([1,false])
Z([[7],[3,'loading']])
Z([1,88])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'buyerName']])
Z([1,true])
Z([[6],[[7],[3,'item']],[3,'num']])
Z([[6],[[7],[3,'item']],[3,'payTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_99_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_99_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_99=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_99=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_99_1()
var oBU=_mz(z,'a',['bind:_init',0,'bind:load',1,'class',1,'data-ref',2,'data-t',3,'error',4,'errorText',5,'finished',6,'immediateCheck',7,'loading',8,'offset',9],[],e,s,gg)
var cCU=_v()
_(oBU,cCU)
var oDU=function(aFU,lEU,tGU,gg){
var bIU=_mz(z,'b',['avatar',15,'bind:_init',1,'buyerName',2,'hairline',3,'num',4,'payTime',5],[],aFU,lEU,gg)
_(tGU,bIU)
return tGU
}
cCU.wxXCkey=4
_2z(z,13,oDU,e,s,gg,cCU,'item','index','index')
_(r,oBU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_99();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'] = [$gwx63_XC_99, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'] = $gwx63_XC_99( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js";define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("b3Pu",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{b3Pu:function(t,i,s){s.r(i);var e=s("dLlk"),o={name:"trade-records-list",props:{goodsId:Number,rootKdtId:Number},data:()=>({list:[],pageNo:0,loading:!1,finished:!1,error:!1}),watch:{loading:"checkList",finished:"checkList"},mounted(){setTimeout(()=>{this.getList()},300)},methods:{getList(t){var{pageNo:i=this.pageNo+1}=void 0===t?{}:t;this.goodsId?this.loading||(this.loading=!0,Object(e.a)(this.goodsId,this.rootKdtId,i).then(t=>{var{list:s=[],hasNext:e=!1}=t||{};this.list=this.list.concat(s),this.pageNo=i,this.finished=!e,this.loading=!1}).catch(()=>{this.error=!0,this.loading=!1})):this.finished=!0},checkList(){this.$nextTick(()=>{var t;null==(t=this.$refs.list)||null==t.check||t.check()})}},ud:!0},d=s("9ZMt");i.default=d.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js");$gwx63_XC_100=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_100 || [];
function gz$gwx63_XC_100_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_100_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_100_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_100_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[1,'ec39c'],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'c47937'],[1,'']]])
Z([3,'_tic'])
Z([[7],[3,'showSwipe']])
Z([[7],[3,'showBuyBtn']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_100_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_100_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_100=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_100=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_100_1()
var xKU=_n('view')
_rz(z,xKU,'class',0,e,s,gg)
var oLU=_v()
_(xKU,oLU)
if(_oz(z,2,e,s,gg)){oLU.wxVkey=1
var fMU=_v()
_(oLU,fMU)
if(_oz(z,3,e,s,gg)){fMU.wxVkey=1
}
fMU.wxXCkey=1
}
else{oLU.wxVkey=2
}
oLU.wxXCkey=1
_(r,xKU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_100";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_100();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'] = [$gwx63_XC_100, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'] = $gwx63_XC_100( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js";define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("FgU7",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{FgU7:function(e,t,a){a.r(t);var r=a("KEq0"),i=a.n(r),s=a("gycV"),n=a("q29p"),u=a.n(n),m=i()("public_files/08d3d75bf4079a955f673d5f6aabab65.png","small"),o={name:"trade-records-item",inheritAttrs:!1,externalClasses:["custom-class"],props:{buyerName:String,avatar:{type:String,default:m},num:{type:Number,default:0},payTime:Number,hairline:{type:Boolean,default:!1},showBuyBtn:{type:Boolean,default:!1},position:{type:Array,default:()=>[]},buyBtnText:String,showSwipe:{type:Boolean,default:!1}},computed:{relativePayTime(){var e=Object(s.a)(this.payTime);return this.showSwipe?this.formatPayTime(e,this.payTime):e},avatarUrl(){return i()(this.avatar,"small")},lastStyle(){return this.showBuyBtn?"margin-right: 12px;":""},recordsPayTime(){var e=Object(s.a)(this.payTime);return this.formatPayTime(e,this.payTime)}},methods:{placeOrder(){this.$emit("touchMainBtn",this.position)},formatPayTime:(e,t)=>/\d{1,2}:\d{1,2}:\d{1,2}$/.test(e)?u()(t,"MM月DD日"):e},ud:!0},l=a("9ZMt");t.default=l.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js");$gwx63_XC_101=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_101 || [];
function gz$gwx63_XC_101_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_101_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_101_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_101_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'c5fb55'])
Z([1,true])
Z(z[2])
Z([3,'height: 80%;border-radius: var(--theme-radius-dialog, 16px) var(--theme-radius-dialog, 16px) 0 0;'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z(z[10])
Z([3,'e421c'])
Z(z[0])
Z([3,'c4fdff'])
Z(z[0])
Z([[6],[[7],[3,'goodsBaseInfo']],[3,'id']])
Z([[6],[[7],[3,'shopBaseInfo']],[3,'rootKdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_101_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_101_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_101=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_101=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_101_1()
var hOU=_mz(z,'a',['bind:_init',0,'bind:close',1,'class',1,'closeable',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var oPU=_v()
_(hOU,oPU)
if(_oz(z,11,e,s,gg)){oPU.wxVkey=1
var cQU=_n('view')
_rz(z,cQU,'class',12,e,s,gg)
var oRU=_mz(z,'c',['bind:_init',13,'class',1],[],e,s,gg)
_(cQU,oRU)
var lSU=_mz(z,'b',['bind:_init',15,'goodsId',1,'rootKdtId',2],[],e,s,gg)
_(cQU,lSU)
_(oPU,cQU)
}
oPU.wxXCkey=1
oPU.wxXCkey=3
_(r,hOU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_101";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_101();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'] = [$gwx63_XC_101, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'] = $gwx63_XC_101( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js";define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ud+V",Object.assign({},require("~/v.js").modules,{"ud+V":function(e,o,t){t.r(o);var s=t("ONqW"),r={name:"trade-records-pop",props:{show:{type:Boolean,default:!1},shopBaseInfo:{type:Object,default:()=>({})},goodsBaseInfo:{type:Object,default:()=>({})}},watch:{show(e){e&&this.logger.log({en:"成交记录模块-弹窗-曝光",ei:"trade_records_pop_view",et:"view",pt:"g",params:{goodsId:this.goodsBaseInfo.id}})}},created(){this.logger=Object(s.a)()},methods:{onClose(){this.$emit("close",!1)}},ud:!0},a=t("9ZMt");o.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js");$gwx63_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_102 || [];
function gz$gwx63_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBlock']])
Z([3,'trade-records-block'])
Z([[7],[3,'themeVars']])
Z([3,'_p'])
Z([3,'block-header'])
Z([[8],'tap',[[8],'en',[1,'togglePop']]])
Z([3,'_tic'])
Z([3,'block-header-more__icon'])
Z([3,'arrow'])
Z([3,'14px'])
Z([[2,'>'],[[6],[[7],[3,'tradeRecords']],[3,'length']],[1,0]])
Z([3,'block-body'])
Z([[7],[3,'isShowSwipe']])
Z([[2,'>'],[1,3500],[1,0]])
Z(z[6])
Z(z[3])
Z([3,'true'])
Z([3,'trade-records-swipe'])
Z([3,'0'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([3,'1'])
Z([3,'500'])
Z([3,'#000000'])
Z([3,'rgba(0, 0, 0, .3)'])
Z([1,false])
Z([1,3500])
Z([1,true])
Z([3,'groupIndex'])
Z([3,'tradeRecordsSwipeItem'])
Z([[7],[3,'swipeList']])
Z(z[27])
Z(z[6])
Z([3,'itemIndex'])
Z([3,'record'])
Z([[7],[3,'tradeRecordsSwipeItem']])
Z(z[32])
Z([[6],[[7],[3,'record']],[3,'avatar']])
Z(z[6])
Z(z[3])
Z([[7],[3,'buyBtnText']])
Z([[6],[[7],[3,'record']],[3,'buyerName']])
Z([[8],'touchMainBtn',[[8],'en',[1,'clickButton']]])
Z([[6],[[7],[3,'record']],[3,'num']])
Z([[6],[[7],[3,'record']],[3,'payTime']])
Z([[4],[[5],[[5],[[2,'+'],[[7],[3,'groupIndex']],[1,1]]],[[2,'+'],[[7],[3,'itemIndex']],[1,1]]]])
Z([[7],[3,'showBuyBtn']])
Z([[7],[3,'showSwipe']])
Z(z[6])
Z([3,'index'])
Z(z[33])
Z([[7],[3,'tradeRecords']])
Z(z[48])
Z(z[36])
Z(z[6])
Z(z[40])
Z([[7],[3,'index']])
Z(z[42])
Z(z[43])
Z(z[46])
Z(z[6])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'togglePop']]])
Z([[7],[3,'goodsBaseInfo']])
Z([[7],[3,'shopBaseInfo']])
Z([[7],[3,'showPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_102=true;
var x=['./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_102_1()
var tUU=_v()
_(r,tUU)
if(_oz(z,0,e,s,gg)){tUU.wxVkey=1
var eVU=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oXU=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var xYU=_mz(z,'a',['bind:_init',6,'class',1,'name',2,'size',3],[],e,s,gg)
_(oXU,xYU)
_(eVU,oXU)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,10,e,s,gg)){bWU.wxVkey=1
var oZU=_n('view')
_rz(z,oZU,'class',11,e,s,gg)
var f1U=_v()
_(oZU,f1U)
if(_oz(z,12,e,s,gg)){f1U.wxVkey=1
var c2U=_mz(z,'swiper',['autoplay',13,'bind:_init',1,'bind:change',2,'circular',3,'class',4,'current',5,'data-t',6,'displayMultipleItems',7,'duration',8,'indicatorActiveColor',9,'indicatorColor',10,'indicatorDots',11,'interval',12,'vertical',13],[],e,s,gg)
var h3U=_v()
_(c2U,h3U)
var o4U=function(o6U,c5U,l7U,gg){
var t9U=_n('swiper-item')
_rz(z,t9U,'bind:_init',31,o6U,c5U,gg)
var e0U=_v()
_(t9U,e0U)
var bAV=function(xCV,oBV,oDV,gg){
var cFV=_mz(z,'b',['avatar',36,'bind:_init',1,'bind:touchMainBtn',2,'buyBtnText',3,'buyerName',4,'data-t',5,'num',6,'payTime',7,'position',8,'showBuyBtn',9,'showSwipe',10],[],xCV,oBV,gg)
_(oDV,cFV)
return oDV
}
e0U.wxXCkey=4
_2z(z,34,bAV,o6U,c5U,gg,e0U,'record','itemIndex','itemIndex')
_(l7U,t9U)
return l7U
}
h3U.wxXCkey=4
_2z(z,29,o4U,e,s,gg,h3U,'tradeRecordsSwipeItem','groupIndex','groupIndex')
_(f1U,c2U)
}
else{f1U.wxVkey=2
var hGV=_v()
_(f1U,hGV)
var oHV=function(oJV,cIV,lKV,gg){
var tMV=_mz(z,'b',['avatar',52,'bind:_init',1,'buyerName',2,'index',3,'num',4,'payTime',5,'showSwipe',6],[],oJV,cIV,gg)
_(lKV,tMV)
return lKV
}
hGV.wxXCkey=4
_2z(z,50,oHV,e,s,gg,hGV,'record','index','index')
}
f1U.wxXCkey=1
f1U.wxXCkey=3
f1U.wxXCkey=3
_(bWU,oZU)
}
var eNV=_mz(z,'c',['bind:_init',59,'bind:close',1,'data-t',2,'goodsBaseInfo',3,'shopBaseInfo',4,'show',5],[],e,s,gg)
_(eVU,eNV)
bWU.wxXCkey=1
bWU.wxXCkey=3
_(tUU,eVU)
}
tUU.wxXCkey=1
tUU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'] = [$gwx63_XC_102, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'] = $gwx63_XC_102( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js";define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("0bAs",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"0bAs":function(t,e,i){i.r(e);var s=i("YeA1"),o=i("ONqW"),r=i("dLlk"),n=i("tS13"),h=0,c=1,a="points",l={name:"trade-records-block",data:()=>({showPop:!1,shopBaseInfo:{},goodsBaseInfo:{},shopConfig:{},featureSwitch:{},originRecords:[],totalCount:0,buyBtnText:"",recordsBuyButton:[],currentActivity:{},orderBuyBtn:{},initHeight:75,swipeList:[],isRecordsPageVisible:!0,isRecordsBlockInView:!0,showSwipe:!0,themeCSS:"",pageStyleCSS:""}),logicData:()=>({hasLogBuyView:!1}),computed:{isConfigOpen(){var{showBuyRecord:t,goodsDetailBuyRecord:e=null}=this.shopConfig,i=t?[h,c]:[];if(e)try{i=JSON.parse(e)||i}catch(t){}return i.indexOf(h)>-1},isReachCount(){var t=this.shopConfig.goodsDetailBuyRecordMin;return t&&this.totalCount>=t},showBlock(){return this.isConfigOpen&&this.isReachCount},itemId(){return this.goodsBaseInfo.id},isPageReady(){return!!(this.showBlock&&this.tradeRecords.length&&this.isShowSwipe)},isShowSwipe(){var{type:t=""}=this.currentActivity,e=!["ladderGroupOn","groupOn","tuan","luckyDrawGroup","inSourcingFission"].includes(t);return this.showBlock&&e},showBuyBtn(){var{orderBuyBtn:t}=this;if(t.disabled)return!1;var{name:e="",activityName:i=""}=t;return["homepage","soldout-reminder","wait-sold-eminder","not-display","soldout","limit-buy"].indexOf(e)<0&&["presentExchange","limitedSeckill"].indexOf(i)<0},isBlockVisible(){return this.isRecordsBlockInView&&this.isRecordsPageVisible},height(){return 1===this.tradeRecords.length?35:this.initHeight},tradeRecords(){return this.isShowSwipe?this.originRecords:this.originRecords.slice(0,3)},themeVars(){return this.themeCSS+this.pageStyleCSS}},watch:{showBlock(t){this.ctx.event.emit("trade-records-block:show",t),t&&this.logger.log({en:"成交记录模块-曝光",ei:"trade_records_block_view",et:"view",pt:"g",params:{goodsId:this.itemId}})},isPageReady(t){t&&(this.$nextTick(()=>{this.bindObserver()}),this.showBuyBtn&&this.isBlockVisible&&this.logBuyBtnView(),this.isShowSwipe&&this.isBlockVisible&&this.logTradeRecordsView())}},created(){this.logger=Object(o.a)(),Object(s.b)(this,["shopConfig","goodsBaseInfo","shopBaseInfo","featureSwitch","currentActivity","themeCSS","pageStyleCSS"]),Object(s.b)(this,{recordsBuyButton:t=>{var e=t.filter(t=>t.activityName===a&&t.btnActive===n.a.OPEN_SKU).pop();e||(e=t.map(t=>t).pop());var{name:i="",skuScene:s=""}=e||{};this.buyBtnText="add-cart"===i&&s===n.c.ADD_CART?"去加购":"去下单",this.orderBuyBtn=e}})},mounted(){this.fetchData()},destroyed(){this.unbindObserver()},methods:{togglePop(){this.showPop=!this.showPop,this.lockPageScroll(this.showPop)},fetchData(){var t=this;this.itemId&&Object(r.a)(this.itemId,this.shopBaseInfo.rootKdtId).then(function(e){void 0===e&&(e={}),t.totalCount=e.totalItems||0,t.originRecords=e.list||[],t.swipeList=t.setTwoDimensionalArray(e.list,2)})},lockPageScroll(t){this.ctx.event.emit("page-container:scrollLocked",t)},clickButton(t){var{orderBuyBtn:e}=this;this.ctx.event.emit("records-sku:show",e),this.logBuyBtnClick(t)},bindObserver(){this.unbindObserver();this.$_blockObserver=this.createIntersectionObserver({thresholds:[0,.5,1]}),this.$_blockObserver.relativeToViewport().observe("#js-trade-records",t=>{this.isRecordsBlockInView=t.intersectionRatio>=.5})},unbindObserver(){var t;null==(t=this.$_blockObserver)||t.disconnect(),this.$_blockObserver=null},onChange(){this.showBuyBtn&&this.logBuyBtnView()},setTwoDimensionalArray(t,e){var i=t[0];t.length>1&&t.length%2!=0&&t.push(i);for(var s=[],o=0;o<t.length;o+=e)s.push(t.slice(o,o+e));return s},logTradeRecordsView(){this.logger.log({et:"view",ei:"view_shop_list",en:"新购买记录曝光",pt:"g",params:{goodsId:this.itemId,count:this.totalCount.toString(),component:"shop_list"}})},logBuyBtnView(){this.hasLogBuyView||(this.logger.log({et:"view",ei:"view_goto_buy",en:"去下单曝光",params:{count:this.totalCount.toString(),goodsId:this.itemId,list_count:this.tradeRecords.length,component:"shop_list"}}),this.hasLogBuyView=!0)},logBuyBtnClick(t){this.logger.log({en:"去下单点击",ei:"click_goto_buy",et:"click",pt:"g",params:{count:this.totalCount.toString(),goodsId:this.itemId,list_count:this.tradeRecords.length,position:t,component:"shop_list"}})}},ud:!0},d=i("9ZMt");e.default=d.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js'});require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js");