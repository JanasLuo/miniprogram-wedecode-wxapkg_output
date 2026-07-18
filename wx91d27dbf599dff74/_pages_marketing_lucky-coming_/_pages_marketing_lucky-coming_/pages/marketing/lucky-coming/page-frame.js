var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/assistModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/assistWarnModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/helperModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/auto-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/index',{"component":true,"usingComponents":{"lottery-result-dialog":"./result-dialog/index","lottery-times-panel":"./times-panel/index","reward-detail":"./reward-detail/index","modal":"../modal/modal","helper-modal":"../helperModal/modal","assist-warning":"../assistWarnModal/modal","auto-dialog":"./auto-dialog/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/result-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/reward-detail/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/times-panel/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lotteryList/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/modal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/resourceBanner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/retainModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/winner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/index',{"usingComponents":{"nav-bar":"../../../components/nav-bar/nav-bar","winner-comp":"./components/winner/index","lottery-comp":"./components/lottery/index","lottery-list":"./components/lotteryList/index","retain-modal":"./components/retainModal/modal","resource-banner":"./components/resourceBanner/index","modal":"./components/modal/modal","assist-modal":"./components/assistModal/modal"},"navigationStyle":"custom","navigationBarTextStyle":"white","backgroundColor":"#2B0559"});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/pages/list/index',{"navigationBarTitleText":"中奖晒单","enablePullDownRefresh":true,"disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/pages/records/index',{"navigationBarTitleText":"中奖记录","usingComponents":{}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73 || [];
__WXML_GLOBAL__.ops_set.$gwx73=z;
__WXML_GLOBAL__.ops_init.$gwx73=true;
var nv_require=function(){var nnm={"p_./pages/marketing/lucky-coming/components/lottery/common.wxs":np_0,"p_./pages/marketing/lucky-coming/pages/list/index.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']={};
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] = nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_buttonName = (function (nv_type){switch(nv_parseInt(nv_type)){case 1:return('去下单领取');case 3:return('去下单领取');case 4:return('去使用');case 2:return('好运再来一发');default:return('好运再来一发');}});var nv_formatGrade = (function (nv_grade){switch(nv_parseInt(nv_grade)){case 0:return('特等奖');case 1:return('一等奖');case 2:return('二等奖');case 3:return('三等奖');case 4:return('四等奖');case 5:return('五等奖');case 6:return('六等奖');case 7:return('七等奖');case 8:return('八等奖');case 9:return('九等奖');case 10:return('十等奖');default:return(nv_grade);}});var nv_poolFreeSupport = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_isFreeDrawTask)});var nv_poolCanFree = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_isFreeDrawTask && nv_currentPool.nv_freeDrawInfo.nv_remainFreeTime > 0 && !nv_currentPool.nv_freeDrawInfo.nv_freeDraw)});var nv_poolRealFree = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_freeDraw)});var nv_assistPoolDisabled = (function (nv_currentPool){return(nv_currentPool && (!nv_currentPool.nv_isUsable && nv_currentPool.nv_assistInfo.nv_assistStatus != 2 && nv_currentPool.nv_assistInfo.nv_assistStatus != 4))});var nv_showGuide = (function (nv_data){if (!nv_data.nv_showNewUserGuide){nv_console.nv_log('开关关闭，指引关闭');return(false)};if (!nv_data.nv_isLogin){nv_console.nv_log('用户未登录，指引开启');return(true)};if (!nv_data.nv_isLogin){nv_console.nv_log('用户未登录，指引开启');return(true)};if (!nv_data.nv_isNewUser){nv_console.nv_log('用户非新用户，指引关闭');return(false)};if (nv_data.nv_currentIndex === 0){nv_console.nv_log('用户新用户，且当前奖池序号为0，指引开启');return(true)};nv_console.nv_log('用户新用户，且当前奖池序号不为0',nv_poolFreeSupport(nv_data.nv_currentPool));return(nv_poolFreeSupport(nv_data.nv_currentPool))});var nv_formatterTimer = (function (nv_countdown){var nv_result = ({});if (nv_countdown >= 0){nv_result.nv_hours = (Math.nv_floor(nv_countdown / 3600)) < 10 ? '0' + (Math.nv_floor(nv_countdown / 3600)):(Math.nv_floor(nv_countdown / 3600));nv_result.nv_minutes = (Math.nv_floor(nv_countdown / 60) % 60) < 10 ? '0' + (Math.nv_floor(nv_countdown / 60) % 60):(Math.nv_floor(nv_countdown / 60) % 60);nv_result.nv_seconds = (nv_countdown % 60) < 10 ? '0' + (nv_countdown % 60):(nv_countdown % 60)} else {nv_result.nv_hours = '00';nv_result.nv_minutes = '00';nv_result.nv_seconds = '00'};return([nv_result.nv_hours,nv_result.nv_minutes,nv_result.nv_seconds].nv_join(':'))});nv_module.nv_exports = ({nv_formatGrade:nv_formatGrade,nv_poolFreeSupport:nv_poolFreeSupport,nv_poolCanFree:nv_poolCanFree,nv_showGuide:nv_showGuide,nv_poolRealFree:nv_poolRealFree,nv_buttonName:nv_buttonName,nv_formatterTimer:nv_formatterTimer,nv_assistPoolDisabled:nv_assistPoolDisabled,});return nv_module.nv_exports;}

f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/pages/list/index.wxml']={};
f_['./pages/marketing/lucky-coming/pages/list/index.wxml']['tool'] =f_['./pages/marketing/lucky-coming/pages/list/index.wxs'] || nv_require("p_./pages/marketing/lucky-coming/pages/list/index.wxs");
f_['./pages/marketing/lucky-coming/pages/list/index.wxml']['tool']();

f_['./pages/marketing/lucky-coming/pages/list/index.wxs'] = nv_require("p_./pages/marketing/lucky-coming/pages/list/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_ONE_HOUR = 3600000;var nv_ONE_DAY = 86400000;function nv_relativeTime(nv_timeStr){var nv_nowTime = nv_getDate().nv_getTime();var nv_sourceTime = nv_getDate(nv_timeStr - 0).nv_getTime();var nv_result = '';var nv_diffTime = nv_nowTime - nv_sourceTime;if (nv_isNaN(nv_sourceTime) || nv_diffTime < 0){return('')};if (nv_diffTime < nv_ONE_HOUR){nv_result = '刚刚'} else if (nv_diffTime < nv_ONE_DAY){var nv_hours = (nv_diffTime - nv_diffTime % nv_ONE_HOUR) / nv_ONE_HOUR;nv_result = nv_hours + '小时前'} else {var nv_days = (nv_diffTime - nv_diffTime % nv_ONE_DAY) / nv_ONE_DAY;nv_result = nv_days + '天前'};return(nv_result)};nv_module.nv_exports = ({nv_relativeTime:nv_relativeTime,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx73();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/marketing/lucky-coming/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/marketing/lucky-coming/');$gwx73_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_0 || [];
function gz$gwx73_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'otherPrize'])
Z([3,'result-card other-reward'])
Z([3,'reward-packet cash'])
Z([3,'amount'])
Z([3,'coupon'])
Z([3,'¥'])
Z([3,'num'])
Z([a,[[7],[3,'amount']]])
Z([[7],[3,'couponQuota']])
Z([3,'quto'])
Z([a,[3,'满'],[[7],[3,'couponQuota']],[3,'元可用']])
Z([3,'content'])
Z([3,'packet-desc'])
Z([[7],[3,'couponLimitStr']])
Z([a,[[7],[3,'couponLimitStr']]])
Z([[7],[3,'couponEndTime']])
Z([a,[3,'有效期至'],[[7],[3,'couponEndTime']]])
Z([[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]])
Z([3,'goods-recommend'])
Z([3,'point'])
Z([3,'\n                限时优惠，快点击商品下单吧！\n                '])
Z([[7],[3,'showChange']])
Z([3,'changeSkuGroup'])
Z([3,'change'])
Z([3,'换一换'])
Z([3,'goods-area'])
Z([[7],[3,'skuList']])
Z([3,'skuId'])
Z([3,'good-item'])
Z([3,'gotoGoods'])
Z([3,'sku-img'])
Z([[6],[[7],[3,'item']],[3,'skuId']])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'skuPic']])
Z([3,'sku-price'])
Z([a,[3,'券后 ￥'],[[6],[[7],[3,'item']],[3,'promoPrice']]])
Z([3,'gotoReward'])
Z([3,'reward-btn'])
Z([3,'立即使用'])
Z([[7],[3,'display']])
Z([3,'moverMask'])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([3,'modal-mask'])
Z([[2,'=='],[[7],[3,'type']],[1,'0']])
Z([3,'onTransitionend'])
Z([3,'goAssist'])
Z([3,'modal-container modal-goAssist'])
Z([3,'modal-btn'])
Z([3,'closeModal'])
Z([3,'modal-close'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'1']],[[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,1]]])
Z(z[45])
Z([3,'modal-container modal-assistRes'])
Z([3,'modal-assistRes-content'])
Z([3,'modal-top-bigt'])
Z([3,'modal-top-title'])
Z([a,[3,'获得'],[[6],[[7],[3,'rewardInfo']],[3,'amount']],[3,'元']])
Z([3,'closePanel'])
Z([3,'modal-successBtn'])
Z(z[49])
Z(z[50])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'1']],[[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,2]]])
Z([3,'modal-couponRes'])
Z([3,'modal-couponRes-content'])
Z([3,'modal-top-bigc'])
Z([[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,2]])
Z([3,'modal-other'])
Z([[9],[[9],[[10],[[7],[3,'rewardInfo']]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[[7],[3,'skuGroupNum']]]]],[[8],'skuList',[[7],[3,'skuGroup']]]])
Z(z[0])
Z(z[49])
Z(z[50])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_0=true;
var x=['./pages/marketing/lucky-coming/components/assistModal/modal.wxml'];d_[x[0]]={}
d_[x[0]]["otherPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_0_1()
var b=x[0]+':otherPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/assistModal/modal.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',4,e,s,gg)
var oH=_n('text')
var cI=_oz(z,5,e,s,gg)
_(oH,cI)
_(hG,oH)
var oJ=_n('text')
_rz(z,oJ,'class',6,e,s,gg)
var lK=_oz(z,7,e,s,gg)
_(oJ,lK)
_(hG,oJ)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',9,e,s,gg)
var tM=_oz(z,10,e,s,gg)
_(aL,tM)
_(cF,aL)
}
cF.wxXCkey=1
_(oD,fE)
var eN=_n('view')
_rz(z,eN,'class',11,e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',12,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,13,e,s,gg)){oP.wxVkey=1
var xQ=_oz(z,14,e,s,gg)
_(oP,xQ)
}
else if(_oz(z,15,e,s,gg)){oP.wxVkey=2
var oR=_oz(z,16,e,s,gg)
_(oP,oR)
}
oP.wxXCkey=1
_(eN,bO)
_(oD,eN)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',18,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',19,e,s,gg)
var oV=_oz(z,20,e,s,gg)
_(cT,oV)
var hU=_v()
_(cT,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var cW=_mz(z,'view',['catchtap',22,'class',1],[],e,s,gg)
var oX=_oz(z,24,e,s,gg)
_(cW,oX)
_(hU,cW)
}
hU.wxXCkey=1
_(fS,cT)
var lY=_n('view')
_rz(z,lY,'class',25,e,s,gg)
var aZ=_v()
_(lY,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_n('view')
_rz(z,o6,'class',28,b3,e2,gg)
var f7=_mz(z,'view',['catchtap',29,'class',1,'data-skuid',2],[],b3,e2,gg)
var c8=_mz(z,'image',['class',32,'mode',1,'src',2],[],b3,e2,gg)
_(f7,c8)
var h9=_n('view')
_rz(z,h9,'class',35,b3,e2,gg)
var o0=_oz(z,36,b3,e2,gg)
_(h9,o0)
_(f7,h9)
_(o6,f7)
_(o4,o6)
return o4
}
aZ.wxXCkey=2
_2z(z,26,t1,e,s,gg,aZ,'item','index','skuId')
_(fS,lY)
_(xC,fS)
}
var cAB=_mz(z,'view',['bind:tap',37,'class',1],[],e,s,gg)
var oBB=_oz(z,39,e,s,gg)
_(cAB,oBB)
_(oB,cAB)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,40,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:touchmove',41,'class',1],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',43,e,s,gg)
_(xC,hG)
var oD=_v()
_(xC,oD)
if(_oz(z,44,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'view',['bindanimationend',45,'bindtap',1,'class',2],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',48,e,s,gg)
_(oH,cI)
var oJ=_mz(z,'view',['catchtap',49,'class',1],[],e,s,gg)
_(oH,oJ)
_(oD,oH)
}
var fE=_v()
_(xC,fE)
if(_oz(z,51,e,s,gg)){fE.wxVkey=1
var lK=_mz(z,'view',['bindanimationend',52,'class',1],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',54,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',55,e,s,gg)
_(aL,tM)
var eN=_n('view')
_rz(z,eN,'class',56,e,s,gg)
var bO=_oz(z,57,e,s,gg)
_(eN,bO)
_(aL,eN)
_(lK,aL)
var oP=_mz(z,'view',['catchtap',58,'class',1],[],e,s,gg)
_(lK,oP)
var xQ=_mz(z,'view',['catchtap',60,'class',1],[],e,s,gg)
_(lK,xQ)
_(fE,lK)
}
var cF=_v()
_(xC,cF)
if(_oz(z,62,e,s,gg)){cF.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',63,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',64,e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',65,e,s,gg)
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,66,e,s,gg)){cT.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',67,e,s,gg)
var cW=_v()
_(oV,cW)
var oX=_oz(z,69,e,s,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,68,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],54,30)
_(cT,oV)
}
cT.wxXCkey=1
_(oR,fS)
var t1=_mz(z,'view',['catchtap',70,'class',1],[],e,s,gg)
_(oR,t1)
_(cF,oR)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxml'] = [$gwx73_XC_0, './pages/marketing/lucky-coming/components/assistModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxml'] = $gwx73_XC_0( './pages/marketing/lucky-coming/components/assistModal/modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxss'] = setCssToHead([".",[1],"modal{position:fixed;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;overflow:hidden}\n.",[1],"modal,.",[1],"modal-mask{top:0;right:0;left:0;bottom:0}\n.",[1],"modal-mask{background-color:rgba(0,0,0,.7);position:absolute;z-index:0}\n.",[1],"modal-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box}\n.",[1],"modal-goAssist{width:",[0,742],";height:",[0,1200],";background:50%/",[0,750]," ",[0,1624]," no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/158266/26/25189/297534/64646961F226771b4/0deb88e6fee11bfc.png)}\n.",[1],"modal-btn{position:absolute;top:",[0,360],";width:",[0,750],";height:",[0,750],";background:top/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/102774/36/32965/762933/641959acF9a58128e/a767d67e93cef859.png)}\n.",[1],"modal-assistRes{width:",[0,750],";height:",[0,1200],";background:top/contain no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/214253/35/27412/225288/641955b5Fe1a46b25/e917e769c34e4954.gif)}\n.",[1],"modal-assistRes-content{position:relative;width:",[0,741],";height:",[0,741],";background:top/contain no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/114203/20/34136/142542/641963c8Fce27d05c/9bce32296241875c.png)}\n.",[1],"modal-successBtn{position:absolute;top:",[0,820],";width:",[0,450],";height:",[0,150],"}\n.",[1],"modal-top-bigc,.",[1],"modal-top-bigt{position:absolute;left:50%;top:",[0,-120],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,588],";height:",[0,255],"}\n.",[1],"modal-top-bigt{background:top/contain no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/116626/9/36059/5936/64646960F4e05f9ac/aea7baf101b44239.png)}\n.",[1],"modal-top-bigc{background:top/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/136808/20/29252/11252/64644795F4be3742d/4aac17d719793a1f.png)}\n.",[1],"modal-top-title{margin:0 auto;width:",[0,588],";height:",[0,140],";text-align:center;font-size:",[0,80],";font-family:PingFang SC;font-weight:900;color:#fff88f}\n.",[1],"modal-close{position:absolute;height:",[0,44],";width:",[0,44],";padding:",[0,20],";bottom:",[0,110],";background:50%/",[0,44]," ",[0,44]," no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png);z-index:999}\n.",[1],"modal.",[1],"enter .",[1],"modal-container{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both}\n.",[1],"modal.",[1],"out .",[1],"modal-container{-webkit-animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both;animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both}\n.",[1],"modal.",[1],"enter .",[1],"modal-assistRes-content{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .5s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .5s both}\n.",[1],"modal-couponRes{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:3;background:top/contain no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/214253/35/27412/225288/641955b5Fe1a46b25/e917e769c34e4954.gif);width:",[0,750],";height:",[0,1200],"}\n.",[1],"modal-couponRes,.",[1],"modal-couponRes-content{position:relative}\n.",[1],"modal-couponRes .",[1],"modal-other{-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box}\n.",[1],"modal-couponRes .",[1],"modal-other,.",[1],"modal-couponRes .",[1],"result-card{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"modal-couponRes .",[1],"result-card{width:",[0,542],";border-radius:",[0,8],";overflow:hidden;-webkit-animation:rotateYEnter .2s ease;animation:rotateYEnter .2s ease}\n.",[1],"modal-couponRes .",[1],"result-card.",[1],"other-reward{background:linear-gradient(156.91deg,#ffe39a,#fff6f6 66.04316633184303%,#ffb489);border-radius:",[0,20],"}\n.",[1],"modal-couponRes .",[1],"reward-packet{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;margin-top:",[0,32],";margin-bottom:",[0,18],"}\n.",[1],"modal-couponRes .",[1],"reward-packet.",[1],"cash{width:",[0,492],";height:",[0,114],";background:50%/cover no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/217302/13/26625/8002/646474d8Fed8981f5/4cf965d8b5291f45.png)}\n.",[1],"modal-couponRes .",[1],"reward-packet .",[1],"amount{font-family:JDZH-Regular;width:",[0,180],";-webkit-flex:0 0 auto;flex:0 0 auto;text-align:center;font-size:",[0,24],";color:#fa2c19}\n.",[1],"modal-couponRes .",[1],"reward-packet .",[1],"amount .",[1],"coupon{height:",[0,60],";line-height:",[0,60],";font-size:",[0,32],"}\n.",[1],"modal-couponRes .",[1],"reward-packet .",[1],"amount .",[1],"coupon .",[1],"num{font-size:",[0,60],";font-weight:700}\n.",[1],"modal-couponRes .",[1],"reward-packet .",[1],"amount .",[1],"quto{height:",[0,32],";line-height:",[0,32],";margin-top:",[0,-4],";font-size:",[0,16],";font-family:PingFang SC;font-weight:600}\n.",[1],"modal-couponRes .",[1],"reward-packet .",[1],"content{padding-left:",[0,24],";padding-right:",[0,20],"}\n.",[1],"modal-couponRes .",[1],"reward-packet .",[1],"packet-desc{font-size:",[0,24],";font-family:PingFang SC;color:#fa2c19}\n.",[1],"modal-couponRes .",[1],"goods-recommend{position:relative;box-sizing:border-box;padding:0 ",[0,24],";width:100%}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"point{font-size:",[0,24],";color:#000}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"point .",[1],"change{font-size:",[0,20],";position:absolute;right:",[0,24],";top:0}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"goods-area{margin-top:",[0,20],";display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"good-item{margin-bottom:",[0,20],"}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-img{position:relative;width:",[0,145],";height:",[0,145],";background:#fff;border:",[0,3]," solid #fecaca;border-radius:",[0,18],";overflow:hidden}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-img .",[1],"img{width:100%;height:100%}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-price{position:absolute;bottom:0;padding:",[0,2]," ",[0,8],";background:linear-gradient(180deg,#ffbe00,#ff8900);border-radius:",[0,15]," ",[0,15]," ",[0,15]," 0;font-size:",[0,18],";font-family:JDZH-Regular;font-weight:500;color:#0b0b0b}\n.",[1],"modal-couponRes .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-line-price{font-size:",[0,18],";font-family:JDZH-Regular;color:#0b0b0b;text-align:center;text-decoration:line-through}\n.",[1],"modal-couponRes .",[1],"reward-btn{margin-top:",[0,20],";margin-bottom:",[0,32],";width:",[0,434],";height:",[0,106],";background:linear-gradient(178.67deg,#ffbe40,#fa2f1a 57.55611181804189%,#fa2c19);border-radius:",[0,56],";box-shadow:inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6);display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;font-size:",[0,42],";font-family:PingFang SC;font-weight:600;color:#fff}\n@-webkit-keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}@keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/assistModal/modal.wxss"});
}$gwx73_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_1 || [];
function gz$gwx73_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([3,'modal-mask'])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([3,'modal-title'])
Z([3,'奖池库存告急'])
Z([3,'modal-desc'])
Z([3,'剩余奖品不多，快去完成任务吧'])
Z([3,'modal-icon'])
Z([3,'onClick'])
Z([3,'modal-btn'])
Z([[7],[3,'assistInfo']])
Z([3,'share'])
Z([3,'邀请好友助力'])
Z([3,'gotoOther'])
Z([3,'modal-secondary-btn'])
Z([3,'去领其他福利'])
Z([3,'closePanel'])
Z([3,'modal-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_1=true;
var x=['./pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_1_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',1,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',2,e,s,gg)
_(o4,x5)
var o6=_mz(z,'view',['bindanimationend',3,'class',1],[],e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',5,e,s,gg)
var c8=_oz(z,6,e,s,gg)
_(f7,c8)
_(o6,f7)
var h9=_n('view')
_rz(z,h9,'class',7,e,s,gg)
var o0=_oz(z,8,e,s,gg)
_(h9,o0)
_(o6,h9)
var cAB=_n('view')
_rz(z,cAB,'class',9,e,s,gg)
_(o6,cAB)
var oBB=_mz(z,'button',['bindtap',10,'class',1,'data-assist-info',2,'openType',3],[],e,s,gg)
var lCB=_oz(z,14,e,s,gg)
_(oBB,lCB)
_(o6,oBB)
var aDB=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var tEB=_n('text')
var eFB=_oz(z,17,e,s,gg)
_(tEB,eFB)
_(aDB,tEB)
_(o6,aDB)
var bGB=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
_(o6,bGB)
_(o4,o6)
_(b3,o4)
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'] = [$gwx73_XC_1, './pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'] = $gwx73_XC_1( './pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/assistWarnModal/modal.wxss'] = setCssToHead([".",[1],"modal{position:fixed;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"modal,.",[1],"modal-mask{top:0;right:0;left:0;bottom:0}\n.",[1],"modal-mask{background-color:rgba(0,0,0,.7);position:absolute;z-index:0}\n.",[1],"modal-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box;width:",[0,506],";padding:",[0,50],";background:linear-gradient(138deg,#fff,#ffe3ce);border-radius:",[0,50],"}\n.",[1],"modal-title{font-size:",[0,30],";font-weight:600}\n.",[1],"modal-desc,.",[1],"modal-title{text-align:center;color:#000}\n.",[1],"modal-desc{font-size:",[0,24],";font-weight:400}\n.",[1],"modal-icon{margin-top:",[0,52],";width:",[0,218],";height:",[0,212],";background:50%/contain no-repeat url(https://s2-relay.360buyimg.com/relay/c/cut/5/a34104d98be11b35189c68b9330f3f2f)}\n.",[1],"modal-btn{box-sizing:border-box;width:",[0,356],";padding:",[0,20],";margin-top:",[0,33],";background:linear-gradient(90deg,#ff404f,#fa2c19);border-radius:",[0,44],";font-size:",[0,32],";font-weight:600;color:#fff;text-align:center;box-shadow:inset 0 ",[0,-2]," ",[0,12]," 0 hsla(0,0%,100%,.6);line-height:inherit}\n.",[1],"modal-btn:after{content:none}\n.",[1],"modal-secondary-btn{margin-top:",[0,18],";margin-bottom:",[0,-24],";width:120px;text-align:center;font-size:",[0,24],";font-weight:600;color:#cb5000;padding:0;background-color:transparent;line-height:inherit}\n.",[1],"modal-secondary-btn:after{content:none}\n.",[1],"modal-close{position:absolute;height:",[0,44],";width:",[0,44],";bottom:",[0,-84],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png)}\n.",[1],"modal.",[1],"enter .",[1],"modal-container{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both}\n.",[1],"modal.",[1],"out .",[1],"modal-container{-webkit-animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both;animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both}\n@-webkit-keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}@keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/assistWarnModal/modal.wxss"});
}$gwx73_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_2 || [];
function gz$gwx73_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([3,'modal-mask'])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([[2,'?:'],[[7],[3,'isShowEmptyError']],[1,'height: 511rpx'],[1,'height: 588rpx']])
Z([3,'modal-title'])
Z([3,'今日邀请记录'])
Z([3,'height: calc(100vh - 118rpx);'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowEmpty']]],[[2,'!'],[[7],[3,'isShowEmptyError']]]])
Z([3,'helper-list'])
Z([[7],[3,'helperList']])
Z([3,'*this'])
Z([3,'helper-item'])
Z([3,'helper-item-img'])
Z([3,'aspectFit'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'headPic']],[[6],[[7],[3,'item']],[3,'headPic']],[[7],[3,'defaultHeadPic']]])
Z([3,'helper-item-detail'])
Z([3,'helper-item-name'])
Z([a,[3,'好友【'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'nickName']],[[6],[[7],[3,'item']],[3,'nickName']],[1,'京东用户']],[3,'】为你成功助力']])
Z([3,'helper-item-date'])
Z([a,[[6],[[7],[3,'item']],[3,'assistTime']]])
Z([[2,'&&'],[[7],[3,'isShowEmpty']],[[2,'!'],[[7],[3,'isShowEmptyError']]]])
Z([3,'modal-icon close'])
Z([[7],[3,'isShowEmptyError']])
Z([3,'modal-icon error'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'completionFlag']]],[[7],[3,'needNum']]],[[7],[3,'rewardNum']]])
Z([3,'helper-people'])
Z([3,'再邀'])
Z([3,'helper-num'])
Z([a,[[7],[3,'needNum']]])
Z([a,[3,'人即可免费抽'],[[7],[3,'rewardNum']],[3,'次']])
Z([3,'closePanel'])
Z([3,'modal-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_2=true;
var x=['./pages/marketing/lucky-coming/components/helperModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_2_1()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',1,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',2,e,s,gg)
_(oJB,fKB)
var cLB=_mz(z,'view',['bindanimationend',3,'class',1,'style',2],[],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',6,e,s,gg)
var cOB=_n('text')
var oPB=_oz(z,7,e,s,gg)
_(cOB,oPB)
_(oNB,cOB)
_(cLB,oNB)
var lQB=_mz(z,'scroll-view',['scrollY',-1,'style',8],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,9,e,s,gg)){aRB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',10,e,s,gg)
var oVB=_v()
_(bUB,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_n('view')
_rz(z,o2B,'class',13,fYB,oXB,gg)
var c3B=_mz(z,'image',['class',14,'mode',1,'src',2],[],fYB,oXB,gg)
_(o2B,c3B)
var o4B=_n('view')
_rz(z,o4B,'class',17,fYB,oXB,gg)
var l5B=_n('view')
_rz(z,l5B,'class',18,fYB,oXB,gg)
var a6B=_oz(z,19,fYB,oXB,gg)
_(l5B,a6B)
_(o4B,l5B)
var t7B=_n('view')
_rz(z,t7B,'class',20,fYB,oXB,gg)
var e8B=_oz(z,21,fYB,oXB,gg)
_(t7B,e8B)
_(o4B,t7B)
_(o2B,o4B)
_(cZB,o2B)
return cZB
}
oVB.wxXCkey=2
_2z(z,11,xWB,e,s,gg,oVB,'item','index','*this')
_(aRB,bUB)
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,22,e,s,gg)){tSB.wxVkey=1
var b9B=_n('view')
_rz(z,b9B,'class',23,e,s,gg)
_(tSB,b9B)
}
var eTB=_v()
_(lQB,eTB)
if(_oz(z,24,e,s,gg)){eTB.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',25,e,s,gg)
_(eTB,o0B)
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
_(cLB,lQB)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,26,e,s,gg)){hMB.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',27,e,s,gg)
var oBC=_oz(z,28,e,s,gg)
_(xAC,oBC)
var fCC=_n('text')
_rz(z,fCC,'class',29,e,s,gg)
var cDC=_oz(z,30,e,s,gg)
_(fCC,cDC)
_(xAC,fCC)
var hEC=_oz(z,31,e,s,gg)
_(xAC,hEC)
_(hMB,xAC)
}
var oFC=_mz(z,'view',['bindtap',32,'class',1],[],e,s,gg)
_(cLB,oFC)
hMB.wxXCkey=1
_(oJB,cLB)
_(xIB,oJB)
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/helperModal/modal.wxml'] = [$gwx73_XC_2, './pages/marketing/lucky-coming/components/helperModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/helperModal/modal.wxml'] = $gwx73_XC_2( './pages/marketing/lucky-coming/components/helperModal/modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/helperModal/modal.wxss'] = setCssToHead([".",[1],"modal{position:fixed;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"modal,.",[1],"modal-mask{top:0;right:0;left:0;bottom:0}\n.",[1],"modal-mask{background-color:rgba(0,0,0,.7);position:absolute;z-index:0}\n.",[1],"modal-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box;width:",[0,506],";height:",[0,588],";padding:",[0,31]," ",[0,30]," ",[0,59],";background:linear-gradient(138deg,#fff,#ffe3ce);border-radius:",[0,32]," ",[0,32]," ",[0,50]," ",[0,50],"}\n.",[1],"modal-title{text-align:center;font-size:",[0,30],";font-weight:600;color:#000;height:",[0,50],"}\n.",[1],"modal-icon{display:none;width:",[0,280],";height:",[0,280],";background:50%/contain no-repeat}\n.",[1],"modal-icon.",[1],"close{width:",[0,350],";height:",[0,400],";display:block;margin-left:",[0,85],";background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/55111/30/20343/55739/64141a09F3c634b5c/f5d062884dc08cf9.png)}\n.",[1],"modal-icon.",[1],"error{width:",[0,377],";height:",[0,266],";display:block;margin-left:",[0,64],";margin-top:",[0,60],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/167860/25/33432/68657/64255753F434ef8bc/ba4e5dd431de8ed1.png)}\n.",[1],"modal-icon.",[1],"wait{display:block;margin-right:",[0,-30],";background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/139043/1/31811/61186/63857c31E953583cb/2a4d2261ea90f30a.png)}\n.",[1],"modal-btn{box-sizing:border-box;width:",[0,356],";padding:",[0,36],";background:linear-gradient(270deg,#ff404f,#fa2c19);border-radius:",[0,44],";font-size:",[0,32],";font-weight:600;color:#fff;text-align:center;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"modal-close{position:absolute;height:",[0,44],";width:",[0,44],";bottom:",[0,-84],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png)}\n.",[1],"modal.",[1],"enter .",[1],"modal-container{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both}\n.",[1],"modal.",[1],"out .",[1],"modal-container{-webkit-animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both;animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both}\n.",[1],"helper-list{margin-top:",[0,14],";height:",[0,400],"}\n.",[1],"helper-item{display:-webkit-flex;display:flex;margin-bottom:",[0,20],"}\n.",[1],"helper-item-img{width:",[0,80],";height:",[0,80],";min-width:",[0,80],";border-radius:50%}\n.",[1],"helper-item-detail{margin-left:",[0,21],";margin-top:",[0,8],"}\n.",[1],"helper-item-name{width:",[0,338],";font-size:",[0,22],";color:#000;display:block;margin-bottom:",[0,5],"}\n.",[1],"helper-item-date{font-size:",[0,22],";color:#6e6e6e}\n.",[1],"helper-people{text-align:center}\n.",[1],"helper-num{font-size:",[0,28],";color:#ff2424}\n@-webkit-keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}@keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/helperModal/modal.wxss"});
}$gwx73_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_3 || [];
function gz$gwx73_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'preventMove'])
Z([3,'auto-mask'])
Z([3,'auto-mask-box'])
Z([3,'none'])
Z([3,'false'])
Z([3,'auto-mask-box-title'])
Z(z[4])
Z(z[5])
Z([3,'str'])
Z([3,'您有'])
Z([3,'num'])
Z([a,[[7],[3,'remainFreeTime']]])
Z(z[9])
Z([3,'次免费抽奖机会'])
Z([3,'auto-mask-box-tip'])
Z(z[4])
Z(z[5])
Z([3,'\n            新人福利  100%中奖\n        '])
Z([3,'clickBtn'])
Z([3,'auto-mask-box-btn'])
Z(z[4])
Z(z[5])
Z([3,'btn-text'])
Z(z[4])
Z(z[5])
Z([3,'免费抽水果'])
Z([3,'time-text'])
Z(z[4])
Z(z[5])
Z([a,[3,'\n                （'],[[7],[3,'scendTime']],[3,'秒）\n            ']])
Z([3,'auto-mask-box-ani'])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_3=true;
var x=['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_3_1()
var oHC=_v()
_(r,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var lIC=_mz(z,'view',['catch:touchmove',1,'class',1],[],e,s,gg)
var aJC=_mz(z,'view',['class',3,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var tKC=_mz(z,'view',['class',6,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var eLC=_n('text')
_rz(z,eLC,'class',9,e,s,gg)
var bMC=_oz(z,10,e,s,gg)
_(eLC,bMC)
_(tKC,eLC)
var oNC=_n('text')
_rz(z,oNC,'class',11,e,s,gg)
var xOC=_oz(z,12,e,s,gg)
_(oNC,xOC)
_(tKC,oNC)
var oPC=_n('text')
_rz(z,oPC,'class',13,e,s,gg)
var fQC=_oz(z,14,e,s,gg)
_(oPC,fQC)
_(tKC,oPC)
_(aJC,tKC)
var cRC=_mz(z,'view',['class',15,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var hSC=_oz(z,18,e,s,gg)
_(cRC,hSC)
_(aJC,cRC)
var oTC=_mz(z,'view',['bind:tap',19,'class',1,'hoverClass',2,'hoverStopPropagation',3],[],e,s,gg)
var cUC=_mz(z,'view',['class',23,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var oVC=_oz(z,26,e,s,gg)
_(cUC,oVC)
_(oTC,cUC)
var lWC=_mz(z,'view',['class',27,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var aXC=_oz(z,30,e,s,gg)
_(lWC,aXC)
_(oTC,lWC)
var tYC=_mz(z,'view',['class',31,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
_(oTC,tYC)
_(aJC,oTC)
_(lIC,aJC)
_(oHC,lIC)
}
oHC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'] = [$gwx73_XC_3, './pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'] = $gwx73_XC_3( './pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxss'] = setCssToHead([".",[1],"auto-mask{position:fixed;top:0;right:0;left:0;bottom:0;background-color:rgba(0,0,0,.6);-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;background:50%/cover no-repeat rgba(0,0,0,.6);overflow:hidden}\n.",[1],"auto-mask,.",[1],"auto-mask-box{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"auto-mask-box{width:100%;padding-top:",[0,200],";position:relative}\n.",[1],"auto-mask-box-title{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;height:",[0,54],";width:100%;font-size:",[0,64],";font-family:PingFang SC;font-weight:600;margin-bottom:",[0,64],"}\n.",[1],"auto-mask-box-title .",[1],"str{background-image:linear-gradient(180deg,#fff,#ffe374);-webkit-background-clip:text;color:transparent}\n.",[1],"auto-mask-box-title .",[1],"num{padding-left:",[0,6],";padding-right:",[0,6],";font-size:",[0,68],";background-image:linear-gradient(180deg,#fff,#e85715);-webkit-background-clip:text;color:transparent}\n.",[1],"auto-mask-box-tip{margin:0 auto ",[0,22],";width:",[0,328],";height:",[0,69],";background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/155656/5/36477/9792/646339d1F32cfe2bc/41062d5704092a3e.png);background-position:50%;background-repeat:no-repeat;background-size:contain;font-size:",[0,28],";font-family:STYuanti;font-weight:400;color:#ff6409}\n.",[1],"auto-mask-box-btn,.",[1],"auto-mask-box-tip{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"auto-mask-box-btn{margin:0 auto;width:",[0,562],";height:",[0,100],";background:linear-gradient(90deg,#ff404f,#fa2c19);border-radius:",[0,50],";box-shadow:0 ",[0,5]," 0 0 rgba(250,44,25,.32),inset 0 ",[0,-2]," ",[0,12]," 0 hsla(0,0%,100%,.6);-webkit-flex-direction:row;flex-direction:row;box-sizing:border-box;padding-bottom:",[0,4],"}\n.",[1],"auto-mask-box-btn .",[1],"btn-text{font-size:",[0,56],";font-family:PingFang SC;font-weight:600;color:#fff}\n.",[1],"auto-mask-box-btn .",[1],"time-text{font-size:",[0,36],";font-family:PingFang SC;font-weight:600;color:#fff}\n.",[1],"auto-mask-box-ani{position:absolute;width:",[0,160],";height:",[0,160],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/150284/15/36569/15025/6463456fFb45d3137/9951bf348f36882c.png);background-position:50%;background-repeat:no-repeat;background-size:contain;bottom:",[0,-70],";left:50%;margin-left:",[0,120],";-webkit-animation:wobble-ver-right 2s linear infinite both;animation:wobble-ver-right 2s linear infinite both}\n@-webkit-keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}@keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxss"});
}$gwx73_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_4 || [];
function gz$gwx73_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuPrize'])
Z([3,'cashPrize'])
Z([3,'couponPrize'])
Z([3,'pool-floor'])
Z([3,'pool-nav'])
Z([3,'poolNavBar'])
Z([[6],[[7],[3,'nav']],[3,'prev']])
Z([3,'navClick'])
Z([3,'pool-nav-item'])
Z([[6],[[6],[[7],[3,'nav']],[3,'prev']],[3,'idx']])
Z([a,[[6],[[6],[[7],[3,'nav']],[3,'prev']],[3,'name']]])
Z([3,'pool-nav-item current'])
Z([a,[[6],[[7],[3,'currentPool']],[3,'poolName']]])
Z([[6],[[7],[3,'nav']],[3,'next']])
Z(z[7])
Z(z[8])
Z([[6],[[6],[[7],[3,'nav']],[3,'next']],[3,'idx']])
Z([a,[[6],[[6],[[7],[3,'nav']],[3,'next']],[3,'name']]])
Z([3,'reward-pools'])
Z([3,'reward-info-area'])
Z([3,'reward-info'])
Z([[6],[[7],[3,'currentPool']],[3,'probability']])
Z([3,'name'])
Z([3,'info-item'])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,'：'],[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'reward-area'])
Z([3,'bg-top'])
Z([3,'bg-center'])
Z([a,[3,'height: calc('],[[2,'?:'],[[7],[3,'poolHeight']],[[6],[[7],[3,'poolHeight']],[[6],[[7],[3,'currentPool']],[3,'poolId']]],[1,0]],[3,'px - 86rpx);']])
Z([3,'light light-v light-left'])
Z([3,'light light-v light-right'])
Z([3,'light light-h light-top'])
Z([3,'light light-h light-bottom'])
Z(z[6])
Z(z[7])
Z([3,'swiper-nav swiper-nav-prev'])
Z([3,'W_jdgwxcx_bocaigame_slidebutton'])
Z(z[9])
Z(z[13])
Z(z[7])
Z([3,'swiper-nav swiper-nav-next'])
Z(z[36])
Z(z[16])
Z([3,'bg-bottom'])
Z([3,'reward-process'])
Z([[2,'&&'],[[7],[3,'currentPool']],[[2,'>'],[[6],[[7],[3,'currentPool']],[3,'progressSpeed']],[1,0]]])
Z([3,'\n                        奖品剩余\n                        '])
Z([3,'process-bar'])
Z([3,'process-bar-point'])
Z([a,[3,'width: '],[[6],[[7],[3,'currentPool']],[3,'progressSpeed']],[3,'%']])
Z([3,' 当前奖池奖品已抽完 '])
Z([3,'changeCurrent'])
Z([a,[3,'reward-pool-item '],[[2,'&&'],[[7],[3,'startLotteryStatus']],[1,'mask-show']]])
Z([[7],[3,'currentIndex']])
Z([a,[3,'height: '],z[28][2],[3,'px;']])
Z([3,'poolIdx'])
Z([3,'pool'])
Z([[7],[3,'drawArea']])
Z([3,'poolId'])
Z([3,'swiper-item'])
Z([3,'reward-window'])
Z([a,[3,'pool-'],[[6],[[7],[3,'pool']],[3,'poolId']]])
Z([3,'rewardIdx'])
Z([[6],[[7],[3,'pool']],[3,'productInfo']])
Z([3,'rewardGrade'])
Z([a,[3,'reward-item item-'],[[7],[3,'rewardIdx']]])
Z([3,'rewardJump'])
Z([3,'reward-item-content'])
Z([[7],[3,'item']])
Z(z[61][2])
Z([3,'reward-level-tag'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatGrade']],[[5],[[6],[[7],[3,'item']],[3,'rewardGrade']]]]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,3]]])
Z([3,'reward-sku-img'])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'rewardImg']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,2]])
Z([3,'reward-red-packet'])
Z([3,'amount'])
Z([a,[3,'\n                                        '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,0]],[1,'￥'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,'红包']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,4]])
Z([3,'reward-coupon'])
Z(z[79])
Z([a,z[80][1],z[80][2]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,'券']]])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'quota']])
Z([3,'desc'])
Z([a,[3,'满'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'quota']],[3,'可用']])
Z(z[87])
Z(z[88])
Z([3,'神秘优惠券'])
Z([3,'reward-name'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'rewardName']]])
Z([[6],[[7],[3,'item']],[3,'rewardTag']])
Z([3,'buy-tag'])
Z([a,[[6],[[7],[3,'item']],[3,'rewardTag']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,0]])
Z([3,'reward-value'])
Z([a,[3,'价值￥'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']]])
Z([[2,'=='],[[7],[3,'rewardIdx']],[1,0]])
Z([3,'shine-mask'])
Z([[2,'<'],[[7],[3,'rewardIdx']],[1,2]])
Z([3,'star-mask'])
Z([3,'reward-mask'])
Z([3,'clearfix'])
Z([3,'pool-bottom-area'])
Z([[2,'=='],[[6],[[7],[3,'currentPool']],[3,'poolType']],[1,4]])
Z([3,'assistHandle'])
Z([3,'start-lottery-btn'])
Z([[6],[[7],[3,'currentPool']],[3,'assistInfo']])
Z([[12],[[6],[[7],[3,'tools']],[3,'assistPoolDisabled']],[[5],[[7],[3,'currentPool']]]])
Z([[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'canShare']],[[2,'<'],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]]],[[7],[3,'isLogin']]],[1,'share'],[1,false]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'currentPool']],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,1]]]],[[2,'!'],[[6],[[7],[3,'currentPool']],[3,'isUsable']]]])
Z([3,'福利堵车中 请明天再来'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'currentPool']],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]]],[[6],[[7],[3,'currentPool']],[3,'isUsable']]])
Z([3,'立即免费抽奖'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'currentPool']],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]]],[[2,'!'],[[6],[[7],[3,'currentPool']],[3,'isUsable']]]])
Z([3,'来晚了，奖品已抢光'])
Z([[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,4]])
Z([3,'已免费抽奖，查看奖品'])
Z([3,'邀好友助力 免费抽大奖'])
Z([[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,2]])
Z([3,'assist-tips'])
Z([3,'assist-tips-title'])
Z([3,'\n                   再邀请'])
Z([3,'assist-hit-color'])
Z([a,[[2,'-'],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'needNum']],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistNum']]]])
Z([3,'人免费抽1次'])
Z([[2,'>='],[[7],[3,'runningCountdown']],[1,0]])
Z([3,'，仅剩'])
Z(z[128])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatterTimer']],[[5],[[7],[3,'runningCountdown']]]]])
Z([3,'assist-process'])
Z([3,'assist-process-item empty'])
Z([[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'visualList']])
Z([3,'id'])
Z([a,[3,'assist-process-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[1,'active'],[1,'']]])
Z(z[47])
Z(z[48])
Z([a,z[49][1],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'processWidth']],z[49][3]])
Z([3,'openHelperRecord'])
Z([3,'assist-record-link'])
Z([3,'邀请记录'])
Z([3,'assist-white-block'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]],[[6],[[7],[3,'currentPool']],[3,'isUsable']]])
Z([3,'left-time-text'])
Z(z[131])
Z([3,'\n                                抽奖机会将在'])
Z(z[128])
Z([a,z[134][1]])
Z([3,'后失效\n                        '])
Z([3,'\n                                抽奖机会即将过期\n                        '])
Z([3,'h-line'])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]],[[6],[[7],[3,'currentPool']],[3,'isUsable']]],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,4]]])
Z(z[143])
Z(z[144])
Z(z[145])
Z([3,'selectTimes'])
Z(z[111])
Z([[2,'&&'],[[7],[3,'currentPool']],[[2,'!'],[[6],[[7],[3,'currentPool']],[3,'isUsable']]]])
Z(z[162])
Z([3,'该奖池已达抽奖上限'])
Z([[12],[[6],[[7],[3,'tools']],[3,'poolRealFree']],[[5],[[7],[3,'currentPool']]]])
Z([3,'新人首次免费抽奖'])
Z([[12],[[6],[[7],[3,'tools']],[3,'poolCanFree']],[[5],[[7],[3,'currentPool']]]])
Z([3,'￥ 0.01 好运来一发'])
Z([[2,'!='],[[6],[[7],[3,'currentPool']],[3,'payMoney']],[1,0.01]])
Z([3,'origin-price'])
Z([a,[3,'原价￥'],[[6],[[7],[3,'currentPool']],[3,'payMoney']]])
Z([a,[3,'￥'],z[171][2],[3,' 好运来一发']])
Z([[12],[[6],[[7],[3,'tools']],[3,'showGuide']],[[5],[[9],[[9],[[9],[[9],[[8],'showNewUserGuide',[[7],[3,'showNewUserGuide']]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'isNewUser',[[7],[3,'isNewUser']]]],[[8],'currentPool',[[7],[3,'currentPool']]]],[[8],'currentIndex',[[7],[3,'currentIndex']]]]]])
Z([3,'new-user-tips'])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([3,'新人登录享1分抽奖'])
Z([[2,'&&'],[[12],[[6],[[7],[3,'tools']],[3,'poolCanFree']],[[5],[[7],[3,'currentPool']]]],[[6],[[7],[3,'currentPool']],[3,'isUsable']]])
Z([3,'新人首抽仅需1分钱'])
Z([3,'100%中奖'])
Z([3,'hand'])
Z([[2,'&&'],[[12],[[6],[[7],[3,'tools']],[3,'poolCanFree']],[[5],[[7],[3,'currentPool']]]],[[2,'!'],[[7],[3,'isNewUser']]]])
Z([3,'free-tips'])
Z([a,[3,' 可1分抽奖'],[[6],[[6],[[7],[3,'currentPool']],[3,'freeDrawInfo']],[3,'remainFreeTime']],[3,'次 ']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'currentPool']],[[6],[[7],[3,'currentPool']],[3,'freeDrawInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'currentPool']],[3,'freeDrawInfo']],[3,'remainCostTime']],[1,0]]])
Z([3,'free-lottery-tips'])
Z([3,'\n                原价再抽'])
Z([3,'times'])
Z([a,[[6],[[6],[[7],[3,'currentPool']],[3,'freeDrawInfo']],[3,'remainCostTime']]])
Z([3,'次可得'])
Z([3,'count-color'])
Z([3,'1分抽奖'])
Z([3,'机会\n            '])
Z([3,'closeResult'])
Z(z[193])
Z([3,'showResultError'])
Z([[7],[3,'channel']])
Z([[7],[3,'crossAnimPartOneUrl']])
Z([[7],[3,'crossAnimPartTwoUrl']])
Z([[7],[3,'payOrderId']])
Z([[7],[3,'payPoolId']])
Z([[7],[3,'startLotteryStatus']])
Z([3,'closeErrorTips'])
Z([[2,'||'],[[7],[3,'btnText']],[1,'确定']])
Z([[2,'!'],[[2,'!'],[[7],[3,'errorTips']]]])
Z([[7],[3,'errorTips']])
Z(z[112])
Z([3,'closeAssistWarnTips'])
Z([[2,'!'],[[2,'!'],[[7],[3,'showAssistWarning']]]])
Z([[7],[3,'rewardDetail']])
Z([[2,'!'],[[2,'!'],[[7],[3,'rewardDetail']]]])
Z(z[197])
Z(z[198])
Z([3,'bind-layer'])
Z(z[112])
Z([3,'closeHelperRecord'])
Z(z[196])
Z([[7],[3,'showHelperRecord']])
Z([3,'assist-complete'])
Z([[2,'!'],[[7],[3,'showAssistComplete']]])
Z([3,'assist-complete-mask'])
Z([3,'assist-complete-container'])
Z([3,'closeAutoDialog'])
Z([[7],[3,'remainFreeTime']])
Z([[7],[3,'autoDialogShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_4=true;
var x=['./pages/marketing/lucky-coming/components/lottery/index.wxml'];d_[x[0]]={}
d_[x[0]]["skuPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var b=x[0]+':skuPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/index.wxml"],"",1)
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
d_[x[0]]["cashPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var b=x[0]+':cashPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/index.wxml"],"",1)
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
d_[x[0]]["couponPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var b=x[0]+':couponPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/index.wxml"],"",1)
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
var z=gz$gwx73_XC_4_1()
var b1C=_n('view')
_rz(z,b1C,'class',3,e,s,gg)
var o2C=_mz(z,'view',['class',4,'id',1],[],e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,6,e,s,gg)){x3C.wxVkey=1
var f5C=_mz(z,'view',['catchtap',7,'class',1,'data-idx',2],[],e,s,gg)
var c6C=_oz(z,10,e,s,gg)
_(f5C,c6C)
_(x3C,f5C)
}
var h7C=_n('view')
_rz(z,h7C,'class',11,e,s,gg)
var o8C=_n('view')
var c9C=_oz(z,12,e,s,gg)
_(o8C,c9C)
_(h7C,o8C)
_(o2C,h7C)
var o4C=_v()
_(o2C,o4C)
if(_oz(z,13,e,s,gg)){o4C.wxVkey=1
var o0C=_mz(z,'view',['catchtap',14,'class',1,'data-idx',2],[],e,s,gg)
var lAD=_oz(z,17,e,s,gg)
_(o0C,lAD)
_(o4C,o0C)
}
x3C.wxXCkey=1
o4C.wxXCkey=1
_(b1C,o2C)
var aBD=_n('view')
_rz(z,aBD,'class',18,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',19,e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',20,e,s,gg)
var bED=_v()
_(eDD,bED)
var oFD=function(oHD,xGD,fID,gg){
var hKD=_n('view')
_rz(z,hKD,'class',23,oHD,xGD,gg)
var oLD=_oz(z,24,oHD,xGD,gg)
_(hKD,oLD)
_(fID,hKD)
return fID
}
bED.wxXCkey=2
_2z(z,21,oFD,e,s,gg,bED,'item','index','name')
_(tCD,eDD)
_(aBD,tCD)
var cMD=_n('view')
_rz(z,cMD,'class',25,e,s,gg)
var oND=_n('view')
_rz(z,oND,'class',26,e,s,gg)
_(cMD,oND)
var lOD=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',29,e,s,gg)
_(lOD,eRD)
var bSD=_n('view')
_rz(z,bSD,'class',30,e,s,gg)
_(lOD,bSD)
var oTD=_n('view')
_rz(z,oTD,'class',31,e,s,gg)
_(lOD,oTD)
var xUD=_n('view')
_rz(z,xUD,'class',32,e,s,gg)
_(lOD,xUD)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,33,e,s,gg)){aPD.wxVkey=1
var oVD=_mz(z,'view',['catchtap',34,'class',1,'data-eid',2,'data-idx',3],[],e,s,gg)
_(aPD,oVD)
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,38,e,s,gg)){tQD.wxVkey=1
var fWD=_mz(z,'view',['catchtap',39,'class',1,'data-eid',2,'data-idx',3],[],e,s,gg)
_(tQD,fWD)
}
aPD.wxXCkey=1
tQD.wxXCkey=1
_(cMD,lOD)
var cXD=_n('view')
_rz(z,cXD,'class',43,e,s,gg)
var hYD=_n('view')
_rz(z,hYD,'class',44,e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,45,e,s,gg)){oZD.wxVkey=1
var c1D=_oz(z,46,e,s,gg)
_(oZD,c1D)
var o2D=_n('view')
_rz(z,o2D,'class',47,e,s,gg)
var l3D=_mz(z,'view',['class',48,'style',1],[],e,s,gg)
_(o2D,l3D)
_(oZD,o2D)
}
else{oZD.wxVkey=2
var a4D=_oz(z,50,e,s,gg)
_(oZD,a4D)
}
oZD.wxXCkey=1
_(cXD,hYD)
_(cMD,cXD)
var t5D=_mz(z,'swiper',['circular',-1,'bindchange',51,'class',1,'current',2,'style',3],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_n('swiper-item')
_rz(z,cBE,'class',59,x9D,o8D,gg)
var hCE=_mz(z,'view',['class',60,'id',1],[],x9D,o8D,gg)
var oDE=_v()
_(hCE,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_n('view')
_rz(z,eJE,'class',65,lGE,oFE,gg)
var bKE=_mz(z,'view',['catchtap',66,'class',1,'data-item',2,'data-pool-id',3],[],lGE,oFE,gg)
var cPE=_n('view')
_rz(z,cPE,'class',70,lGE,oFE,gg)
var hQE=_oz(z,71,lGE,oFE,gg)
_(cPE,hQE)
_(bKE,cPE)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,72,lGE,oFE,gg)){oLE.wxVkey=1
var oRE=_n('view')
_rz(z,oRE,'class',73,lGE,oFE,gg)
var cSE=_mz(z,'image',['class',74,'mode',1,'src',2],[],lGE,oFE,gg)
_(oRE,cSE)
_(oLE,oRE)
}
else if(_oz(z,77,lGE,oFE,gg)){oLE.wxVkey=2
var oTE=_n('view')
_rz(z,oTE,'class',78,lGE,oFE,gg)
var lUE=_n('view')
_rz(z,lUE,'class',79,lGE,oFE,gg)
var aVE=_oz(z,80,lGE,oFE,gg)
_(lUE,aVE)
var tWE=_n('text')
var eXE=_oz(z,81,lGE,oFE,gg)
_(tWE,eXE)
_(lUE,tWE)
_(oTE,lUE)
_(oLE,oTE)
}
else if(_oz(z,82,lGE,oFE,gg)){oLE.wxVkey=3
var bYE=_n('view')
_rz(z,bYE,'class',83,lGE,oFE,gg)
var x1E=_n('view')
_rz(z,x1E,'class',84,lGE,oFE,gg)
var o2E=_oz(z,85,lGE,oFE,gg)
_(x1E,o2E)
var f3E=_n('text')
var c4E=_oz(z,86,lGE,oFE,gg)
_(f3E,c4E)
_(x1E,f3E)
_(bYE,x1E)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,87,lGE,oFE,gg)){oZE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',88,lGE,oFE,gg)
var o6E=_oz(z,89,lGE,oFE,gg)
_(h5E,o6E)
_(oZE,h5E)
}
else{oZE.wxVkey=2
var c7E=_n('view')
_rz(z,c7E,'class',91,lGE,oFE,gg)
var o8E=_oz(z,92,lGE,oFE,gg)
_(c7E,o8E)
_(oZE,c7E)
}
oZE.wxXCkey=1
_(oLE,bYE)
}
var l9E=_n('view')
_rz(z,l9E,'class',93,lGE,oFE,gg)
var tAF=_n('view')
_rz(z,tAF,'class',94,lGE,oFE,gg)
var eBF=_oz(z,95,lGE,oFE,gg)
_(tAF,eBF)
_(l9E,tAF)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,96,lGE,oFE,gg)){a0E.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',97,lGE,oFE,gg)
var oDF=_oz(z,98,lGE,oFE,gg)
_(bCF,oDF)
_(a0E,bCF)
}
a0E.wxXCkey=1
_(bKE,l9E)
var xME=_v()
_(bKE,xME)
if(_oz(z,99,lGE,oFE,gg)){xME.wxVkey=1
var xEF=_n('view')
_rz(z,xEF,'class',100,lGE,oFE,gg)
var oFF=_oz(z,101,lGE,oFE,gg)
_(xEF,oFF)
_(xME,xEF)
}
var oNE=_v()
_(bKE,oNE)
if(_oz(z,102,lGE,oFE,gg)){oNE.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',103,lGE,oFE,gg)
_(oNE,fGF)
}
var fOE=_v()
_(bKE,fOE)
if(_oz(z,104,lGE,oFE,gg)){fOE.wxVkey=1
var cHF=_n('view')
_rz(z,cHF,'class',105,lGE,oFE,gg)
_(fOE,cHF)
}
var hIF=_n('view')
_rz(z,hIF,'class',106,lGE,oFE,gg)
_(bKE,hIF)
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
_(eJE,bKE)
_(aHE,eJE)
return aHE
}
oDE.wxXCkey=2
_2z(z,63,cEE,x9D,o8D,gg,oDE,'item','rewardIdx','rewardGrade')
var oJF=_n('view')
_rz(z,oJF,'class',107,x9D,o8D,gg)
_(hCE,oJF)
_(cBE,hCE)
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=2
_2z(z,57,b7D,e,s,gg,e6D,'pool','poolIdx','poolId')
_(cMD,t5D)
_(aBD,cMD)
_(b1C,aBD)
var cKF=_n('view')
_rz(z,cKF,'class',108,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,109,e,s,gg)){oLF.wxVkey=1
var aNF=_mz(z,'button',['catchtap',110,'class',1,'data-assist-info',2,'disabled',3,'openType',4],[],e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,115,e,s,gg)){tOF.wxVkey=1
var ePF=_n('text')
var bQF=_oz(z,116,e,s,gg)
_(ePF,bQF)
_(tOF,ePF)
}
else if(_oz(z,117,e,s,gg)){tOF.wxVkey=2
var oRF=_n('text')
var xSF=_oz(z,118,e,s,gg)
_(oRF,xSF)
_(tOF,oRF)
}
else if(_oz(z,119,e,s,gg)){tOF.wxVkey=3
var oTF=_n('text')
var fUF=_oz(z,120,e,s,gg)
_(oTF,fUF)
_(tOF,oTF)
}
else if(_oz(z,121,e,s,gg)){tOF.wxVkey=4
var cVF=_n('text')
var hWF=_oz(z,122,e,s,gg)
_(cVF,hWF)
_(tOF,cVF)
}
else{tOF.wxVkey=5
var oXF=_n('text')
var cYF=_oz(z,123,e,s,gg)
_(oXF,cYF)
_(tOF,oXF)
}
tOF.wxXCkey=1
_(oLF,aNF)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,124,e,s,gg)){lMF.wxVkey=1
var oZF=_n('view')
_rz(z,oZF,'class',125,e,s,gg)
var l1F=_n('view')
_rz(z,l1F,'class',126,e,s,gg)
var t3F=_oz(z,127,e,s,gg)
_(l1F,t3F)
var e4F=_n('text')
_rz(z,e4F,'class',128,e,s,gg)
var b5F=_oz(z,129,e,s,gg)
_(e4F,b5F)
_(l1F,e4F)
var o6F=_oz(z,130,e,s,gg)
_(l1F,o6F)
var a2F=_v()
_(l1F,a2F)
if(_oz(z,131,e,s,gg)){a2F.wxVkey=1
var x7F=_oz(z,132,e,s,gg)
_(a2F,x7F)
var o8F=_n('text')
_rz(z,o8F,'class',133,e,s,gg)
var f9F=_oz(z,134,e,s,gg)
_(o8F,f9F)
_(a2F,o8F)
}
a2F.wxXCkey=1
_(oZF,l1F)
var c0F=_n('view')
_rz(z,c0F,'class',135,e,s,gg)
var hAG=_n('view')
_rz(z,hAG,'class',136,e,s,gg)
_(c0F,hAG)
var oBG=_v()
_(c0F,oBG)
var cCG=function(lEG,oDG,aFG,gg){
var eHG=_n('view')
_rz(z,eHG,'class',139,lEG,oDG,gg)
_(aFG,eHG)
return aFG
}
oBG.wxXCkey=2
_2z(z,137,cCG,e,s,gg,oBG,'item','index','id')
var bIG=_n('view')
_rz(z,bIG,'class',140,e,s,gg)
var oJG=_mz(z,'view',['class',141,'style',1],[],e,s,gg)
_(bIG,oJG)
_(c0F,bIG)
_(oZF,c0F)
var xKG=_mz(z,'view',['catchtap',143,'class',1],[],e,s,gg)
var oLG=_oz(z,145,e,s,gg)
_(xKG,oLG)
_(oZF,xKG)
_(lMF,oZF)
}
else{lMF.wxVkey=2
var fMG=_n('view')
_rz(z,fMG,'class',146,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,147,e,s,gg)){cNG.wxVkey=1
var oPG=_n('view')
_rz(z,oPG,'class',148,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,149,e,s,gg)){cQG.wxVkey=1
var oRG=_oz(z,150,e,s,gg)
_(cQG,oRG)
var lSG=_n('text')
_rz(z,lSG,'class',151,e,s,gg)
var aTG=_oz(z,152,e,s,gg)
_(lSG,aTG)
_(cQG,lSG)
var tUG=_oz(z,153,e,s,gg)
_(cQG,tUG)
}
else{cQG.wxVkey=2
var eVG=_oz(z,154,e,s,gg)
_(cQG,eVG)
}
cQG.wxXCkey=1
_(cNG,oPG)
var bWG=_n('view')
_rz(z,bWG,'class',155,e,s,gg)
_(cNG,bWG)
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,156,e,s,gg)){hOG.wxVkey=1
var oXG=_mz(z,'view',['catchtap',157,'class',1],[],e,s,gg)
var xYG=_oz(z,159,e,s,gg)
_(oXG,xYG)
_(hOG,oXG)
}
cNG.wxXCkey=1
hOG.wxXCkey=1
_(lMF,fMG)
}
lMF.wxXCkey=1
}
else{oLF.wxVkey=2
var f1G=_mz(z,'button',['catchtap',160,'class',1,'disabled',2],[],e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,163,e,s,gg)){c2G.wxVkey=1
var o4G=_n('text')
var c5G=_oz(z,164,e,s,gg)
_(o4G,c5G)
_(c2G,o4G)
}
else if(_oz(z,165,e,s,gg)){c2G.wxVkey=2
var o6G=_n('text')
var l7G=_oz(z,166,e,s,gg)
_(o6G,l7G)
_(c2G,o6G)
}
else if(_oz(z,167,e,s,gg)){c2G.wxVkey=3
var a8G=_n('text')
var e0G=_n('text')
var bAH=_oz(z,168,e,s,gg)
_(e0G,bAH)
_(a8G,e0G)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,169,e,s,gg)){t9G.wxVkey=1
var oBH=_n('text')
_rz(z,oBH,'class',170,e,s,gg)
var xCH=_oz(z,171,e,s,gg)
_(oBH,xCH)
_(t9G,oBH)
}
t9G.wxXCkey=1
_(c2G,a8G)
}
else{c2G.wxVkey=4
var oDH=_n('text')
var fEH=_oz(z,172,e,s,gg)
_(oDH,fEH)
_(c2G,oDH)
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,173,e,s,gg)){h3G.wxVkey=1
var cFH=_n('view')
_rz(z,cFH,'class',174,e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,175,e,s,gg)){hGH.wxVkey=1
var oHH=_oz(z,176,e,s,gg)
_(hGH,oHH)
}
else if(_oz(z,177,e,s,gg)){hGH.wxVkey=2
var cIH=_oz(z,178,e,s,gg)
_(hGH,cIH)
}
else{hGH.wxVkey=3
var oJH=_oz(z,179,e,s,gg)
_(hGH,oJH)
}
hGH.wxXCkey=1
_(h3G,cFH)
var lKH=_n('view')
_rz(z,lKH,'class',180,e,s,gg)
_(h3G,lKH)
}
else if(_oz(z,181,e,s,gg)){h3G.wxVkey=2
var aLH=_n('view')
_rz(z,aLH,'class',182,e,s,gg)
var tMH=_oz(z,183,e,s,gg)
_(aLH,tMH)
_(h3G,aLH)
}
c2G.wxXCkey=1
h3G.wxXCkey=1
_(oLF,f1G)
var oZG=_v()
_(oLF,oZG)
if(_oz(z,184,e,s,gg)){oZG.wxVkey=1
var eNH=_n('view')
_rz(z,eNH,'class',185,e,s,gg)
var bOH=_oz(z,186,e,s,gg)
_(eNH,bOH)
var oPH=_n('text')
_rz(z,oPH,'class',187,e,s,gg)
var xQH=_oz(z,188,e,s,gg)
_(oPH,xQH)
_(eNH,oPH)
var oRH=_oz(z,189,e,s,gg)
_(eNH,oRH)
var fSH=_n('text')
_rz(z,fSH,'class',190,e,s,gg)
var cTH=_oz(z,191,e,s,gg)
_(fSH,cTH)
_(eNH,fSH)
var hUH=_oz(z,192,e,s,gg)
_(eNH,hUH)
_(oZG,eNH)
}
oZG.wxXCkey=1
}
var oVH=_n('slot')
_(cKF,oVH)
oLF.wxXCkey=1
_(b1C,cKF)
_(r,b1C)
var cWH=_mz(z,'lottery-result-dialog',['bindclose',193,'bindcontinue',1,'binderror',2,'channel',3,'crossAnimPartOneUrl',4,'crossAnimPartTwoUrl',5,'orderId',6,'poolId',7,'startLottery',8],[],e,s,gg)
_(r,cWH)
var oXH=_mz(z,'modal',['bindconfirm',202,'btnText',1,'show',2,'title',3],[],e,s,gg)
_(r,oXH)
var lYH=_mz(z,'assist-warning',['assistInfo',206,'bindclosed',1,'show',2],[],e,s,gg)
_(r,lYH)
var aZH=_mz(z,'reward-detail',['item',209,'show',1],[],e,s,gg)
_(r,aZH)
var t1H=_mz(z,'image',['hidden',-1,'src',211],[],e,s,gg)
_(r,t1H)
var e2H=_mz(z,'image',['hidden',-1,'src',212],[],e,s,gg)
_(r,e2H)
var b3H=_n('login-bind-layer')
_rz(z,b3H,'id',213,e,s,gg)
_(r,b3H)
var o4H=_mz(z,'helper-modal',['assistInfo',214,'bindclosed',1,'channel',2,'show',3],[],e,s,gg)
_(r,o4H)
var x5H=_mz(z,'view',['class',218,'hidden',1],[],e,s,gg)
var o6H=_n('view')
_rz(z,o6H,'class',220,e,s,gg)
_(x5H,o6H)
var f7H=_n('view')
_rz(z,f7H,'class',221,e,s,gg)
_(x5H,f7H)
_(r,x5H)
var c8H=_mz(z,'auto-dialog',['bind:closed',222,'remainFreeTime',1,'show',2],[],e,s,gg)
_(r,c8H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/index.wxml'] = [$gwx73_XC_4, './pages/marketing/lucky-coming/components/lottery/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/index.wxml'] = $gwx73_XC_4( './pages/marketing/lucky-coming/components/lottery/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/lottery/index.wxss'] = setCssToHead([".",[1],"pool-floor{margin-top:",[0,36],"}\n.",[1],"pool-nav{box-sizing:border-box;display:-webkit-flex;display:flex;font-size:",[0,24],";height:",[0,80],";width:100%;padding:",[0,4]," ",[0,12]," 0;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-evenly;justify-content:space-evenly;color:hsla(0,0%,100%,.75);background:top/100vw no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/81801/28/24583/17125/64128df9Fa79bc87d/6ba8abd1de7241c5.png)}\n.",[1],"pool-nav-item{-webkit-flex:0 0 auto;flex:0 0 auto;text-align:center;width:",[0,120],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"pool-nav-item.",[1],"current{-webkit-flex:1;flex:1;color:#fff;font-size:",[0,32],";margin:0 ",[0,32],";max-width:",[0,350],"}\n.",[1],"pool-nav-item.",[1],"current\x3ewx-view{max-width:100%;padding:0 ",[0,36],";border-radius:",[0,32],";background-color:#c22300;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reward-pools .",[1],"reward-info-area{padding-top:",[0,4],";background:0 ",[0,-15],"/100vw calc(100% + ",[0,15],") no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/50363/17/24220/87239/641414c8F2b2550e1/fbe8ae1d44f896d1.png)}\n.",[1],"reward-pools .",[1],"reward-info{margin:0 auto;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-around;justify-content:space-around;width:",[0,520],";font-size:",[0,18],";color:#fff;background:#ff484b;box-shadow:0 0 ",[0,8]," ",[0,3]," #ffdf32;border:",[0,3]," solid #fffcef;border-radius:",[0,32],";padding:0 ",[0,10],";height:",[0,78],";text-align:center}\n.",[1],"reward-pools .",[1],"reward-info .",[1],"info-item{margin:0 ",[0,8],"}\n.",[1],"reward-pools .",[1],"reward-area{position:relative;padding-bottom:",[0,1],"}\n.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav{position:absolute;top:50%;margin-top:",[0,-24],";width:",[0,36],";height:",[0,62],"}\n.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav:after,.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav:before{position:absolute;left:0;top:",[0,26],";display:block;content:\x22\\200b\x22;border-radius:",[0,4],";background-color:#fff;width:",[0,48],";height:",[0,8],";-webkit-transform-origin:",[0,4]," ",[0,4],";transform-origin:",[0,4]," ",[0,4],"}\n.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav:before{-webkit-transform:rotate(43deg);transform:rotate(43deg)}\n.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav:after{-webkit-transform:rotate(-43deg);transform:rotate(-43deg)}\n.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav.",[1],"swiper-nav-prev{left:",[0,12],"}\n.",[1],"reward-pools .",[1],"reward-area .",[1],"swiper-nav.",[1],"swiper-nav-next{right:",[0,12],";-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n.",[1],"reward-pools .",[1],"bg-top{height:",[0,99],";background:top/100vw no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/199470/24/32360/23239/6412b2b5Fa1e07e64/39d0809744d4acc9.png)}\n.",[1],"reward-pools .",[1],"bg-center{position:relative;height:",[0,520],";transition:height .3s ease;background:top/100vw 100% no-repeat url(https://img11.360buyimg.com/imagetools/jfs/t1/223607/6/20701/122893/64128dfbF4492b8dc/63e3398942fe1084.png)}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light{position:absolute;opacity:.8;-webkit-animation:1.8s steps(3) infinite;animation:1.8s steps(3) infinite}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light-v{top:",[0,-58],";bottom:-28px;width:",[0,50],";background:50%/",[0,50]," repeat-y}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light-h{left:",[0,68],";right:",[0,68],";height:",[0,50],";background:50%/auto ",[0,50]," repeat-x}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light-left{left:",[0,12],";-webkit-transform:rotateX(180deg);transform:rotateX(180deg);background-position-y:",[0,30],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/99108/32/30802/3704/6412b983F5a06523c/25a7abcc1062faab.png);-webkit-animation-name:lucky-coming-light-down;animation-name:lucky-coming-light-down}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light-right{right:",[0,8],";background-position-y:",[0,130],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/99108/32/30802/3704/6412b983F5a06523c/25a7abcc1062faab.png);-webkit-animation-name:lucky-coming-light-up;animation-name:lucky-coming-light-up}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light-top{top:",[0,-112],";background-position-x:",[0,-82],";background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/214272/5/26888/4215/6412b983Ff70706cc/c85bfd257510ccdf.png);-webkit-animation-name:lucky-coming-light-left;animation-name:lucky-coming-light-left}\n.",[1],"reward-pools .",[1],"bg-center .",[1],"light-bottom{bottom:",[0,-108],";-webkit-transform:rotateY(180deg);transform:rotateY(180deg);background-position-x:",[0,-185],";background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/214272/5/26888/4215/6412b983Ff70706cc/c85bfd257510ccdf.png);-webkit-animation-name:lucky-coming-light-right;animation-name:lucky-coming-light-right}\n.",[1],"reward-pools .",[1],"bg-center.",[1],"guide{height:",[0,620],"}\n.",[1],"reward-pools .",[1],"bg-center.",[1],"guide .",[1],"reward-pool-item{position:absolute;z-index:99}\n.",[1],"reward-pools .",[1],"bg-bottom{box-sizing:border-box;padding-top:",[0,38],";height:",[0,266],";margin-bottom:",[0,-152],";background:bottom/100vw no-repeat url(https://img11.360buyimg.com/imagetools/jfs/t1/218400/2/24224/41404/6412e7a7F9ef9c2fd/8a2b2a86d992f813.png)}\n.",[1],"reward-pool-item{position:absolute;top:",[0,46],";left:",[0,64],";right:",[0,60],";box-sizing:border-box;height:",[0,820],";border-radius:",[0,36],";overflow:hidden;-webkit-backface-visibility:hidden;-webkit-transform:translateZ(0)}\n.",[1],"reward-pool-item.",[1],"mask-show .",[1],"reward-mask{display:block!important}\n.",[1],"reward-window{text-align:center;-webkit-transform:translateX(",[0,10],");transform:translateX(",[0,10],")}\n.",[1],"reward-window .",[1],"reward-item{box-sizing:border-box;position:relative;float:left;width:",[0,196],";height:",[0,196],";border-radius:",[0,20],";margin-right:",[0,10],";margin-bottom:",[0,10],";overflow:hidden;background:top/contain no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/218457/4/27014/63841/6412e993F604cbc3d/0c77426aebd4ddcd.png)}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-item-content{position:absolute;top:",[0,4],";right:",[0,4],";left:",[0,4],";bottom:",[0,4],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;border-radius:",[0,34],"}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-level-tag{position:absolute;top:",[0,-4],";left:",[0,-4],";width:",[0,86],";height:",[0,28],";font-size:",[0,20],";color:#fff;background:linear-gradient(180deg,#fa6f00,#ff9d32);border-radius:0 0 ",[0,10]," 0;z-index:1}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-sku-img{margin-top:",[0,10],";width:",[0,140],";height:",[0,140],"}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-sku-img .",[1],"img{width:100%;height:100%}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-name{position:relative;font-size:",[0,24],";color:#333;max-width:calc(100% - ",[0,32],")}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-name .",[1],"text{text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-name .",[1],"buy-tag{position:absolute;top:",[0,-32],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);font-size:",[0,20],";font-weight:400;color:#000;background:#fff;border:",[0,1]," solid #979797;border-radius:",[0,26],";padding:0 ",[0,6],";white-space:nowrap}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-value{display:none;font-family:JDZH-Light;font-size:",[0,20],";font-weight:400;color:#000}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-red-packet{-webkit-flex:0 0 auto;flex:0 0 auto;margin-top:",[0,21],";margin-bottom:",[0,-16],";height:",[0,143],";width:",[0,106],";color:#fff;background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/115459/29/30693/13941/6385f7baE6e3b51b5/450488f90268855a.png)}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-red-packet .",[1],"amount{margin-top:",[0,68],";font-size:",[0,24],"}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-red-packet .",[1],"amount\x3ewx-text{font-size:",[0,36],"}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-coupon{width:",[0,130],";height:",[0,112],";margin-top:",[0,32],";background:50%/contain no-repeat url(https://img11.360buyimg.com/imagetools/jfs/t1/215268/22/23718/3733/637dee36Ec59a8d3a/4e4521ad23abd574.png);color:#fff}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-coupon .",[1],"amount{font-size:",[0,24],"}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-coupon .",[1],"amount\x3ewx-text{font-size:2em}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-coupon .",[1],"desc{margin-top:",[0,8],";font-size:",[0,20],"}\n.",[1],"reward-window .",[1],"reward-item .",[1],"shine-mask{position:absolute;top:",[0,0],";left:",[0,0],";right:",[0,0],";bottom:",[0,0],";z-index:-1;background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/60745/23/24586/123048/6412e994F218c0ee4/679783498e447e9e.png)}\n.",[1],"reward-window .",[1],"reward-item .",[1],"star-mask{position:absolute;top:",[0,49],";left:",[0,34],";right:",[0,15],";bottom:",[0,62],";z-index:1;background:top/contain no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/210445/2/29320/2738/63896276E26176a84/13bdcbc67c5a0c87.png)}\n.",[1],"reward-window .",[1],"reward-item .",[1],"reward-mask{display:none;position:absolute;top:",[0,-4],";left:",[0,-4],";right:",[0,-4],";bottom:",[0,-4],";z-index:2;background:50%/cover no-repeat url(https://img11.360buyimg.com/imagetools/jfs/t1/10301/14/20600/51793/638425a7Edb369140/5a2c4c9def568b12.png)}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0{width:",[0,399],";height:",[0,399],";z-index:2;border-radius:",[0,34],"}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-level-tag{width:",[0,110],";height:",[0,40],";font-size:",[0,28],";background:linear-gradient(180deg,#ff4816,#f50700);border-radius:0 0 10px 0;box-shadow:inset 0 -2px 10px 0 hsla(0,0%,100%,.6)}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-coupon,.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-red-packet,.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-sku-img{width:",[0,300],";height:",[0,300],";margin-top:",[0,20],"}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-red-packet .",[1],"amount{margin-top:",[0,165],"}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-coupon .",[1],"amount,.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-coupon .",[1],"desc{margin-top:",[0,80],"}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-name{max-width:calc(100% - ",[0,160],");font-size:",[0,24],";font-weight:600}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-name .",[1],"buy-tag{-webkit-transform:translateX(",[0,6],");transform:translateX(",[0,6],");top:0;left:100%;background:none;z-index:2}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-0 .",[1],"reward-value{display:block}\n.",[1],"reward-window .",[1],"reward-item.",[1],"item-1 .",[1],"star-mask{top:",[0,-12],";left:",[0,1],";right:",[0,-21],";bottom:",[0,27],"}\n.",[1],"reward-window .",[1],"clearfix{clear:both}\n.",[1],"reward-window-mask{position:fixed;top:0;left:",[0,70],";right:",[0,50],"}\n.",[1],"reward-process{text-align:center;font-size:",[0,22],";color:#fffcfc}\n.",[1],"reward-process .",[1],"process-bar{box-sizing:border-box;display:inline-block;width:",[0,160],";height:",[0,20],";border-radius:",[0,10],";margin-left:",[0,12],";background-repeat:repeat-x;background-color:hsla(0,0%,100%,.57);overflow:hidden}\n.",[1],"reward-process .",[1],"process-bar-point{position:relative;width:100%;height:",[0,20],";border-radius:",[0,10],";background:linear-gradient(90deg,#ff9924,#ffde24);box-shadow:inset 0 ",[0,-2]," ",[0,6]," 0 hsla(0,0%,100%,.7);overflow:hidden;transition:width .6s ease}\n.",[1],"reward-process .",[1],"process-bar-point:after{content:\x22\\200b\x22;position:absolute;top:0;right:0;bottom:0;left:0;background:0 0/",[0,20]," url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEeSURBVDiNjZPNSkMxEEbPh4NUFwr+gFIUpQhuutKdT+4TiOBK3IlKKZaiIIJYECpx4b04TRPvzG6Gw3wnIRFNpZR2gDNcSbokqy7O3PwE6Ln+Kl8W4axJ3QMO3Xwq6aVg18m1hkNgzc3vK3adnKWUDoCBm40lTQp2Ic6Acxbv5K5iF+IMOHX9o6RRwe44yhmw6mY3FbuLKGfArGmeJD0UUo+A/SjnF15XUoeO6eQM+AQmksaF1D6w3TBEuNbwtpI6yOw6OQNGkqaF1F1gwy18jXBG/Vf0M7sQZ5LeCqmb/D7iFnyPcpZDTW1lds9RbmlhSmkdWHHgTNJHlCsZ9vh7JgBLR/2PW1iYUjLg26XOJX0V7KpcbigW72ResatyPxhUkcPJPewBAAAAAElFTkSuQmCC);-webkit-animation:lucky-coming-process 1s linear infinite;animation:lucky-coming-process 1s linear infinite}\n.",[1],"start-lottery-btn{position:relative;box-sizing:border-box;padding-top:",[0,4],";padding-bottom:",[0,40],";margin:",[0,4]," auto 0;width:",[0,463],";height:",[0,112],";line-height:1.5;font-size:",[0,36],";font-family:JDZH-Regular;color:#fff;border:none;overflow:visible;background:top/100% 100% no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/198643/22/31013/49539/6412cb50Fb844a3c9/04ac0cf06b2e0632.png);display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"start-lottery-btn:active:not([disabled]){padding-top:",[0,0],";padding-bottom:",[0,14],";background:top/100% 100% no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/68074/10/25269/46124/6412cb4fFad7ddd59/539062b8d103a8fd.png)}\n.",[1],"start-lottery-btn:after{content:none}\n.",[1],"start-lottery-btn[disabled]{background-color:transparent!important}\n.",[1],"start-lottery-btn .",[1],"origin-price{margin-top:",[0,-12],";display:block;font-size:",[0,24],";font-weight:400;color:hsla(0,0%,100%,.62);text-decoration:line-through}\n.",[1],"start-lottery-btn .",[1],"free-tips{right:0;font-size:",[0,20],";color:#000}\n.",[1],"start-lottery-btn .",[1],"free-tips,.",[1],"start-lottery-btn .",[1],"new-user-tips{position:absolute;top:0;padding:",[0,4]," ",[0,14],";background:#fcf72c;border-radius:",[0,20]," ",[0,20]," ",[0,20]," 0;line-height:1.41}\n.",[1],"start-lottery-btn .",[1],"new-user-tips{right:",[0,-30],";font-size:",[0,26],";color:#ff6409;box-shadow:inset 0 ",[0,-3]," ",[0,1]," 0 #ff9b26,inset 0 ",[0,3]," ",[0,4]," 0 #fff7da}\n.",[1],"start-lottery-btn .",[1],"hand{position:absolute;top:",[0,60],";right:",[0,-90],";width:",[0,186],";height:",[0,170],";background:50%/cover no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/178481/40/31316/6089/6384ab45E9051b253/ea86daa619d4bdc4.png);-webkit-animation:moveTips .6s cubic-bezier(.075,.82,.165,1) infinite alternate;animation:moveTips .6s cubic-bezier(.075,.82,.165,1) infinite alternate}\n.",[1],"assist-record-link{font-weight:400;color:#cb5000;text-decoration:underline;text-align:center}\n.",[1],"assist-tips{background-color:#ffeab9;border-radius:",[0,30],";margin:",[0,10]," ",[0,20]," ",[0,20],";position:relative;box-sizing:border-box;padding:",[0,2],"}\n.",[1],"assist-tips:after{content:\x22\\200b\x22;position:absolute;top:",[0,-15],";left:calc(50% - ",[0,15],");width:0;height:0;line-height:0;font-size:0;border:",[0,11]," solid transparent;border-top:none;border-bottom:",[0,15]," solid #ffeab9}\n.",[1],"assist-tips .",[1],"assist-tips-title{margin:",[0,12]," ",[0,120]," ",[0,12]," ",[0,24],";font-size:",[0,28],";font-weight:600;color:#cb5000}\n.",[1],"assist-tips .",[1],"assist-hit-color{color:#ff2424}\n.",[1],"assist-tips .",[1],"assist-record-link{position:absolute;top:",[0,18],";right:",[0,18],";z-index:9;font-size:",[0,24],"}\n.",[1],"assist-tips .",[1],"assist-process{display:-webkit-flex;display:flex;position:relative;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,-8]," ",[0,90]," ",[0,12],"}\n.",[1],"assist-tips .",[1],"assist-process .",[1],"process-bar{box-sizing:border-box;position:absolute;top:",[0,6],";width:100%;height:",[0,16],";background:#ffc497;border-radius:10px;box-shadow:inset 0 ",[0,1]," ",[0,5]," 0 #fff,inset 0 ",[0,-1]," ",[0,5]," 0 #ff862a;background-repeat:repeat-x;overflow:hidden;z-index:1}\n.",[1],"assist-tips .",[1],"assist-process .",[1],"process-bar-point{position:relative;width:100%;height:",[0,16],";background:linear-gradient(270deg,#ff5421,#ffa230);border-radius:10px;box-shadow:inset 0 ",[0,2]," ",[0,6]," 0 rgba(255,240,160,.94),inset 0 ",[0,-5]," ",[0,6]," 0 rgba(250,100,100,.5),inset 0 ",[0,-1]," ",[0,3]," 0 rgba(255,253,191,.82);overflow:hidden;transition:width .6s ease;max-width:100%}\n.",[1],"assist-tips .",[1],"assist-process .",[1],"process-bar-point:after{content:\x22\\200b\x22;position:absolute;top:0;right:0;bottom:0;left:0;background:0 0/",[0,20]," url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEeSURBVDiNjZPNSkMxEEbPh4NUFwr+gFIUpQhuutKdT+4TiOBK3IlKKZaiIIJYECpx4b04TRPvzG6Gw3wnIRFNpZR2gDNcSbokqy7O3PwE6Ln+Kl8W4axJ3QMO3Xwq6aVg18m1hkNgzc3vK3adnKWUDoCBm40lTQp2Ic6Acxbv5K5iF+IMOHX9o6RRwe44yhmw6mY3FbuLKGfArGmeJD0UUo+A/SjnF15XUoeO6eQM+AQmksaF1D6w3TBEuNbwtpI6yOw6OQNGkqaF1F1gwy18jXBG/Vf0M7sQZ5LeCqmb/D7iFnyPcpZDTW1lds9RbmlhSmkdWHHgTNJHlCsZ9vh7JgBLR/2PW1iYUjLg26XOJX0V7KpcbigW72ResatyPxhUkcPJPewBAAAAAElFTkSuQmCC);animation:lucky-coming-process 1s linear infinite reverse}\n.",[1],"assist-tips .",[1],"assist-process .",[1],"assist-process-item{z-index:2;width:",[0,24],";height:",[0,24],";background:linear-gradient(180deg,#fffef9,#ffe99a);border:",[0,1]," solid #ffd98b;border-radius:50%;box-shadow:0 ",[0,1]," ",[0,9]," 0 rgba(237,105,54,.5)}\n.",[1],"assist-tips .",[1],"assist-process .",[1],"assist-process-item.",[1],"active{background-image:linear-gradient(180deg,#ffa461,#ff1d1d);border-color:1px solid #ffe5ad}\n.",[1],"assist-tips .",[1],"assist-process .",[1],"assist-process-item.",[1],"empty{background-image:none;border:none;box-shadow:none}\n.",[1],"assist-white-block{display:-webkit-flex;display:flex;margin-top:",[0,24],";margin-bottom:",[0,4],";font-size:",[0,20],";min-height:",[0,16],";-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"assist-white-block .",[1],"left-time-text{color:#cb5000}\n.",[1],"assist-white-block .",[1],"left-time-text .",[1],"assist-hit-color{display:inline-block;line-height:26px;margin:0 ",[0,4],";width:",[0,98],";background:rgba(194,84,0,.77);border-radius:",[0,8],";color:#fff;font-family:Helvetica Neue,Helvetica,sans-serif;text-align:center}\n.",[1],"assist-white-block .",[1],"h-line{border:",[0,1]," solid #cb5000;height:24px;margin:",[0,4]," ",[0,20],"}\n.",[1],"assist-complete{position:fixed;top:0;right:0;bottom:0;left:0;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"assist-complete-mask{background-color:rgba(0,0,0,.7);position:absolute;top:0;right:0;left:0;bottom:0;z-index:0}\n.",[1],"assist-complete-container{position:relative;z-index:2;width:100vw;height:",[0,750],";background:50%/contain no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/145031/28/35152/988508/64217053Fd4bb5a61/3e3c5605a0996a65.png)}\n.",[1],"free-lottery-tips{position:relative;text-align:center;font-size:",[0,20],";color:#fff;margin-top:",[0,24],"}\n.",[1],"free-lottery-tips\x3e.",[1],"times{font-family:JDZH-Regular;margin:0 ",[0,4],";padding:",[0,2]," ",[0,6]," ",[0,4],";border-radius:",[0,10],";background:#ffa200;box-shadow:inset 0 ",[0,1]," ",[0,3]," 0 hsla(0,0%,100%,.5019607843137255)}\n.",[1],"free-lottery-tips .",[1],"count-color{color:#fcf72c}\n.",[1],"pool-bottom-area{box-sizing:border-box;position:relative;background:0 100%/100vw calc(100% - ",[0,146],") no-repeat linear-gradient(270deg,#ffe180 .052584134615384616%,#f17f00);min-height:",[0,350],";padding-bottom:calc(env(safe-area-inset-bottom)/2 + ",[0,1],")}\n@-webkit-keyframes lucky-coming-process{0%{background-position:0 0}\nto{background-position:",[0,-20]," 0}\n}@keyframes lucky-coming-process{0%{background-position:0 0}\nto{background-position:",[0,-20]," 0}\n}@-webkit-keyframes lucky-coming-light-down{to{background-position-y:",[0,344],"}\n}@keyframes lucky-coming-light-down{to{background-position-y:",[0,344],"}\n}@-webkit-keyframes lucky-coming-light-up{to{background-position-y:",[0,444],"}\n}@keyframes lucky-coming-light-up{to{background-position-y:",[0,444],"}\n}@-webkit-keyframes lucky-coming-light-left{to{background-position-x:",[0,232],"}\n}@keyframes lucky-coming-light-left{to{background-position-x:",[0,232],"}\n}@-webkit-keyframes lucky-coming-light-right{to{background-position-x:",[0,129],"}\n}@keyframes lucky-coming-light-right{to{background-position-x:",[0,129],"}\n}@-webkit-keyframes moveTips{to{-webkit-transform:translate(",[0,-30],",",[0,-30],");transform:translate(",[0,-30],",",[0,-30],")}\n}@keyframes moveTips{to{-webkit-transform:translate(",[0,-30],",",[0,-30],");transform:translate(",[0,-30],",",[0,-30],")}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/lucky-coming/components/lottery/index.wxss:1:11860)",{path:"./pages/marketing/lucky-coming/components/lottery/index.wxss"});
}$gwx73_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_5 || [];
function gz$gwx73_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuPrize'])
Z([3,'result-card sku-reward'])
Z([3,'reward-level-tag'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatGrade']],[[5],[[7],[3,'rewardGrade']]]]])
Z([3,'reward-sku-img'])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[7],[3,'rewardImg']])
Z([3,'reward-sku-name'])
Z([a,[[7],[3,'rewardName']]])
Z([[7],[3,'showShare']])
Z([3,'reward-show'])
Z([3,'changeShareSwitch'])
Z([a,[3,'reward-show-desc '],[[2,'?:'],[[7],[3,'shareSwitch']],[1,'selected'],[1,'']]])
Z([3,'分享好运动态到晒单广场'])
Z([[7],[3,'showChange']])
Z([3,'randomShareText'])
Z([3,'reward-show-text-change'])
Z([3,'换一换'])
Z([3,'reward-show-text'])
Z([a,[3,'\x22'],[[7],[3,'shareText']],[3,'\x22']])
Z([3,'couponPrize'])
Z(z[1])
Z(z[2])
Z([a,z[3][1]])
Z([3,'result-coupon'])
Z([3,'amount'])
Z([3,'￥'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'extraInfo']],[3,'discount']]])
Z([[6],[[7],[3,'extraInfo']],[3,'quota']])
Z([a,[3,'满'],[[6],[[7],[3,'extraInfo']],[3,'quota']],[3,'元可用']])
Z([[2,'&&'],[[7],[3,'extraInfo']],[[6],[[7],[3,'extraInfo']],[3,'rewardLimitStr']]])
Z([3,'mg-top'])
Z([a,[[6],[[7],[3,'extraInfo']],[3,'rewardLimitStr']]])
Z([3,'coupon-tips'])
Z([3,'可到【京东购物小程序-个人中心-我的优惠券】，查看可适用的商品范围哦~'])
Z([3,'otherPrize'])
Z([3,'result-card other-reward'])
Z(z[2])
Z([a,z[3][1]])
Z([3,'reward-packet cash'])
Z(z[26])
Z(z[27])
Z(z[28])
Z([a,z[29][1]])
Z([3,'content'])
Z([3,'packet-title'])
Z([a,z[9][1]])
Z([3,'packet-desc'])
Z(z[32])
Z([a,z[34][1]])
Z([[2,'&&'],[[7],[3,'extraInfo']],[[6],[[7],[3,'extraInfo']],[3,'rewardEndTime']]])
Z([a,[3,'有效期至'],[[6],[[7],[3,'extraInfo']],[3,'rewardEndTime']]])
Z([[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]])
Z([3,'goods-recommend'])
Z([3,'point'])
Z([3,'\n                限时优惠，快点击商品下单吧！\n                '])
Z(z[15])
Z([3,'changeSkuGroup'])
Z([3,'change'])
Z(z[18])
Z([3,'goods-area'])
Z([[7],[3,'skuList']])
Z([3,'skuId'])
Z([3,'good-item'])
Z([3,'gotoGoods'])
Z([3,'sku-img'])
Z([[6],[[7],[3,'item']],[3,'skuId']])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'skuPic']])
Z([3,'sku-price'])
Z([a,z[27],[[6],[[7],[3,'item']],[3,'promoPrice']]])
Z([[7],[3,'startLottery']])
Z([3,'lottery-mask'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'crossAnimStatus']],[1,1]],[[2,'=='],[[7],[3,'crossAnimStatus']],[1,2]]],[[7],[3,'crossAnimPartOneUrl']],[[7],[3,'crossAnimPartTwoUrl']]],[3,')']])
Z([[2,'!=='],[[7],[3,'crossAnimStatus']],[1,4]])
Z([3,'lottery-mask-bg'])
Z([3,'fireworks top'])
Z([3,'fireworks bottom'])
Z([3,'hand left'])
Z([3,'hand right'])
Z([3,'reward-result'])
Z([3,'result-title'])
Z([a,[3,' '],[[2,'||'],[[6],[[7],[3,'result']],[3,'rewardTitle']],[1,'好运来，恭喜你获得']],[3,' ']])
Z([3,'result-num-desc'])
Z([3,' 1 个奖品 '])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,1]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,3]]])
Z([[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]],[[8],'shareSwitch',[[7],[3,'shareSwitch']]]],[[8],'showShare',[[2,'>'],[[6],[[7],[3,'shareTextGroup']],[3,'length']],[1,0]]]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'shareTextGroup']],[3,'length']],[1,1]]]],[[8],'shareText',[[6],[[6],[[7],[3,'shareTextGroup']],[[7],[3,'shareTextIdx']]],[3,'textContent']]]])
Z(z[0])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,2]])
Z([[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'skuGroup']],[3,'length']],[1,1]]]],[[8],'skuList',[[6],[[7],[3,'skuGroup']],[[7],[3,'skuGroupIdx']]]]])
Z(z[37])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,4]])
Z([[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]])
Z(z[21])
Z([3,'triggerContinue'])
Z([3,'result-btn'])
Z([[6],[[7],[3,'result']],[3,'isUsable']])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'buttonName']],[[5],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']]]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'result']],[3,'remainCostTime']],[1,0]],[[2,'!='],[[6],[[7],[3,'result']],[3,'poolType']],[1,4]]])
Z([3,'result-free-tips'])
Z([a,[3,'再抽'],[[6],[[7],[3,'result']],[3,'remainCostTime']],[3,'次可1分抽奖']])
Z([3,'去买买买'])
Z([3,'closeResult'])
Z([3,'close-btn'])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardGrade']],[1,0]])
Z([3,'lucky-king-flag-anim'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_5=true;
var x=['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'];d_[x[0]]={}
d_[x[0]]["skuPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':skuPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_oz(z,3,e,s,gg)
_(oD,fE)
_(oB,oD)
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var hG=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(cF,hG)
_(oB,cF)
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var cI=_oz(z,9,e,s,gg)
_(oH,cI)
_(oB,oH)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',11,e,s,gg)
var aL=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var tM=_oz(z,14,e,s,gg)
_(aL,tM)
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,15,e,s,gg)){lK.wxVkey=1
var eN=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var bO=_oz(z,18,e,s,gg)
_(eN,bO)
_(lK,eN)
}
var oP=_n('view')
_rz(z,oP,'class',19,e,s,gg)
var xQ=_oz(z,20,e,s,gg)
_(oP,xQ)
_(oJ,oP)
lK.wxXCkey=1
_(xC,oJ)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["couponPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':couponPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',22,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',23,e,s,gg)
var oD=_oz(z,24,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',25,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',26,e,s,gg)
var cI=_oz(z,27,e,s,gg)
_(oH,cI)
var oJ=_n('text')
_rz(z,oJ,'class',28,e,s,gg)
var lK=_oz(z,29,e,s,gg)
_(oJ,lK)
_(oH,oJ)
_(fE,oH)
var cF=_v()
_(fE,cF)
if(_oz(z,30,e,s,gg)){cF.wxVkey=1
var aL=_n('view')
var tM=_oz(z,31,e,s,gg)
_(aL,tM)
_(cF,aL)
}
var hG=_v()
_(fE,hG)
if(_oz(z,32,e,s,gg)){hG.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',33,e,s,gg)
var bO=_oz(z,34,e,s,gg)
_(eN,bO)
_(hG,eN)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,fE)
var oP=_n('view')
_rz(z,oP,'class',35,e,s,gg)
var xQ=_oz(z,36,e,s,gg)
_(oP,xQ)
_(oB,oP)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["otherPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':otherPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',38,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',39,e,s,gg)
var fE=_oz(z,40,e,s,gg)
_(oD,fE)
_(oB,oD)
var cF=_n('view')
_rz(z,cF,'class',41,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',42,e,s,gg)
var oH=_oz(z,43,e,s,gg)
_(hG,oH)
var cI=_n('text')
_rz(z,cI,'class',44,e,s,gg)
var oJ=_oz(z,45,e,s,gg)
_(cI,oJ)
_(hG,cI)
_(cF,hG)
var lK=_n('view')
_rz(z,lK,'class',46,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',47,e,s,gg)
var tM=_oz(z,48,e,s,gg)
_(aL,tM)
_(lK,aL)
var eN=_n('view')
_rz(z,eN,'class',49,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,50,e,s,gg)){bO.wxVkey=1
var oP=_oz(z,51,e,s,gg)
_(bO,oP)
}
else if(_oz(z,52,e,s,gg)){bO.wxVkey=2
var xQ=_oz(z,53,e,s,gg)
_(bO,xQ)
}
bO.wxXCkey=1
_(lK,eN)
_(cF,lK)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,54,e,s,gg)){xC.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',55,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',56,e,s,gg)
var hU=_oz(z,57,e,s,gg)
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,58,e,s,gg)){cT.wxVkey=1
var oV=_mz(z,'view',['catchtap',59,'class',1],[],e,s,gg)
var cW=_oz(z,61,e,s,gg)
_(oV,cW)
_(cT,oV)
}
cT.wxXCkey=1
_(oR,fS)
var oX=_n('view')
_rz(z,oX,'class',62,e,s,gg)
var lY=_v()
_(oX,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_n('view')
_rz(z,x5,'class',65,e2,t1,gg)
var o6=_mz(z,'view',['catchtap',66,'class',1,'data-skuid',2],[],e2,t1,gg)
var f7=_mz(z,'image',['class',69,'mode',1,'src',2],[],e2,t1,gg)
_(o6,f7)
var c8=_n('view')
_rz(z,c8,'class',72,e2,t1,gg)
var h9=_oz(z,73,e2,t1,gg)
_(c8,h9)
_(o6,c8)
_(x5,o6)
_(b3,x5)
return b3
}
lY.wxXCkey=2
_2z(z,63,aZ,e,s,gg,lY,'item','index','skuId')
_(oR,oX)
_(xC,oR)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var o0H=_v()
_(r,o0H)
if(_oz(z,74,e,s,gg)){o0H.wxVkey=1
var cAI=_mz(z,'view',['catchmove',-1,'class',75,'style',1],[],e,s,gg)
var oBI=_n('view')
_rz(z,oBI,'hidden',77,e,s,gg)
var lCI=_n('view')
_rz(z,lCI,'class',78,e,s,gg)
var aDI=_n('view')
_rz(z,aDI,'class',79,e,s,gg)
_(lCI,aDI)
var tEI=_n('view')
_rz(z,tEI,'class',80,e,s,gg)
_(lCI,tEI)
var eFI=_n('view')
_rz(z,eFI,'class',81,e,s,gg)
_(lCI,eFI)
var bGI=_n('view')
_rz(z,bGI,'class',82,e,s,gg)
_(lCI,bGI)
_(oBI,lCI)
var oHI=_n('view')
_rz(z,oHI,'class',83,e,s,gg)
var fKI=_n('view')
_rz(z,fKI,'class',84,e,s,gg)
var cLI=_oz(z,85,e,s,gg)
_(fKI,cLI)
_(oHI,fKI)
var hMI=_n('view')
_rz(z,hMI,'class',86,e,s,gg)
var oNI=_oz(z,87,e,s,gg)
_(hMI,oNI)
_(oHI,hMI)
var xII=_v()
_(oHI,xII)
if(_oz(z,88,e,s,gg)){xII.wxVkey=1
var cOI=_v()
_(xII,cOI)
var oPI=_oz(z,90,e,s,gg)
var lQI=_gd(x[0],oPI,e_,d_)
if(lQI){
var aRI=_1z(z,89,e,s,gg) || {}
var cur_globalf=gg.f
cOI.wxXCkey=3
lQI(aRI,aRI,cOI,gg)
gg.f=cur_globalf
}
else _w(oPI,x[0],77,20)
}
else if(_oz(z,91,e,s,gg)){xII.wxVkey=2
var tSI=_v()
_(xII,tSI)
var eTI=_oz(z,93,e,s,gg)
var bUI=_gd(x[0],eTI,e_,d_)
if(bUI){
var oVI=_1z(z,92,e,s,gg) || {}
var cur_globalf=gg.f
tSI.wxXCkey=3
bUI(oVI,oVI,tSI,gg)
gg.f=cur_globalf
}
else _w(eTI,x[0],82,20)
}
else if(_oz(z,94,e,s,gg)){xII.wxVkey=3
var xWI=_v()
_(xII,xWI)
var oXI=_oz(z,96,e,s,gg)
var fYI=_gd(x[0],oXI,e_,d_)
if(fYI){
var cZI=_1z(z,95,e,s,gg) || {}
var cur_globalf=gg.f
xWI.wxXCkey=3
fYI(cZI,cZI,xWI,gg)
gg.f=cur_globalf
}
else _w(oXI,x[0],87,20)
}
var h1I=_mz(z,'view',['bindtap',97,'class',1],[],e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,99,e,s,gg)){o2I.wxVkey=1
var o4I=_n('text')
var l5I=_oz(z,100,e,s,gg)
_(o4I,l5I)
_(o2I,o4I)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,101,e,s,gg)){c3I.wxVkey=1
var a6I=_n('view')
_rz(z,a6I,'class',102,e,s,gg)
var t7I=_oz(z,103,e,s,gg)
_(a6I,t7I)
_(c3I,a6I)
}
c3I.wxXCkey=1
}
else{o2I.wxVkey=2
var e8I=_n('text')
var b9I=_oz(z,104,e,s,gg)
_(e8I,b9I)
_(o2I,e8I)
}
o2I.wxXCkey=1
_(oHI,h1I)
var o0I=_mz(z,'view',['bindtap',105,'class',1],[],e,s,gg)
_(oHI,o0I)
var oJI=_v()
_(oHI,oJI)
if(_oz(z,107,e,s,gg)){oJI.wxVkey=1
var xAJ=_n('view')
_rz(z,xAJ,'class',108,e,s,gg)
_(oJI,xAJ)
}
xII.wxXCkey=1
oJI.wxXCkey=1
_(oBI,oHI)
_(cAI,oBI)
_(o0H,cAI)
}
o0H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'] = [$gwx73_XC_5, './pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'] = $gwx73_XC_5( './pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxss'] = setCssToHead([".",[1],"lottery-mask{position:fixed;top:0;right:0;left:0;bottom:0;background-color:rgba(0,0,0,.6);-webkit-justify-content:center;justify-content:center;background:50%/cover no-repeat rgba(0,0,0,.6)}\n.",[1],"lottery-mask,.",[1],"lottery-mask .",[1],"reward-result{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"lottery-mask .",[1],"reward-result{position:relative;-webkit-transform-style:preserve-3d;transform-style:preserve-3d;-webkit-perspective:",[0,1000],";perspective:",[0,1000],";z-index:3}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-title{font-size:",[0,56],";font-weight:600}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-num-desc,.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-title{color:#fa7373;-webkit-animation:zoomOutEnter .6s cubic-bezier(.175,.885,.32,1.275);animation:zoomOutEnter .6s cubic-bezier(.175,.885,.32,1.275)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-num-desc{font-size:",[0,36],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-card{position:relative;width:",[0,506],";border-radius:",[0,8],";overflow:hidden;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-animation:rotateYEnter .2s ease;animation:rotateYEnter .2s ease}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-card.",[1],"sku-reward{background:#fff}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-card.",[1],"other-reward{background:linear-gradient(143deg,#fff,#fdc4c4)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-coupon{width:",[0,301],";height:",[0,305],";background:50%/100% 100% url(https://img13.360buyimg.com/img/jfs/t1/78837/30/23286/11629/63b3cbe8Feabfb198/b312e32794442763.png) no-repeat;color:#fff;text-align:center;margin:",[0,133]," auto ",[0,77],";font-size:",[0,28],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-coupon .",[1],"amount{font-weight:500}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-coupon .",[1],"amount .",[1],"num{font-size:",[0,96],";font-weight:600}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-coupon .",[1],"mg-top{margin-top:",[0,64],";overflow:hidden;width:100%;word-break:keep-all}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"coupon-tips{font-size:",[0,20],";font-weight:400;color:rgba(0,0,0,.76);margin:0 ",[0,39]," ",[0,69],";text-align:center}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-level-tag{position:absolute;top:0;left:0;background:linear-gradient(138.51deg,#ff6339,#ff4f4f);border-radius:0 0 ",[0,8]," 0;color:#fff;font-size:",[0,30],";line-height:",[0,52],";width:",[0,166],";text-align:center}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;margin-top:",[0,62],";margin-bottom:",[0,18],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet.",[1],"cash{width:",[0,476],";height:",[0,119],";padding:0 ",[0,12],";background:50%/contain no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/10493/27/20346/2598/638425a8E5a774b1b/53ffb9afaeec61b9.png)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet .",[1],"amount{font-family:JDZH-Regular;width:",[0,118],";-webkit-flex:0 0 auto;flex:0 0 auto;text-align:center;font-size:",[0,24],";color:#fff}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet .",[1],"amount .",[1],"num{font-size:",[0,48],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet .",[1],"content{color:#fff;padding-left:",[0,24],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet .",[1],"packet-title{font-size:",[0,24],";font-weight:600}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-packet .",[1],"packet-desc{font-size:",[0,20],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend{position:relative;box-sizing:border-box;padding:0 ",[0,24]," ",[0,30],";width:100%}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"point{font-size:",[0,24],";color:#000}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"point .",[1],"change{font-size:",[0,20],";position:absolute;right:",[0,24],";top:0}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"goods-area{margin-top:",[0,20],";display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"good-item{margin-bottom:",[0,20],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-img{position:relative;width:",[0,145],";height:",[0,145],";background:#fff;border:",[0,3]," solid #fecaca;border-radius:",[0,18],";overflow:hidden}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-img .",[1],"img{width:100%;height:100%}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-price{position:absolute;bottom:0;padding:",[0,2]," ",[0,8],";background:linear-gradient(180deg,#ffbe00,#ff8900);border-radius:",[0,15]," ",[0,15]," ",[0,15]," 0;font-size:",[0,18],";font-family:JDZH-Regular;font-weight:500;color:#0b0b0b}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"goods-recommend .",[1],"good-item .",[1],"sku-line-price{font-size:",[0,18],";font-family:JDZH-Regular;color:#0b0b0b;text-align:center;text-decoration:line-through}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-sku-img{width:",[0,350],";height:",[0,350],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-sku-img .",[1],"img{width:100%;height:100%}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-sku-name{font-size:",[0,30],";font-weight:600;color:#333}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-sku-desc{font-size:",[0,24],";font-weight:500;color:#2d2d2d}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-sku-btn{margin-top:",[0,16],";margin-bottom:",[0,32],";padding:",[0,10]," ",[0,40],";background:linear-gradient(160deg,#fa00f1,#9a32ff);border-radius:",[0,40],";box-shadow:inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6);font-size:",[0,30],";font-weight:600;color:#fff}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-show{box-sizing:border-box;position:relative;padding:",[0,16]," ",[0,16]," ",[0,30],";width:100%;background:linear-gradient(145deg,#ffadad 10%,#fff6f6 45%,#ffadad 80%)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-show-desc{font-size:",[0,20],";color:rgba(0,0,0,.76)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-show-desc:before{display:inline-block;vertical-align:middle;content:\x22\\200b\x22;width:",[0,20],";height:",[0,20],";margin-right:",[0,6],";background:0 ",[0,-22],"/",[0,20]," no-repeat url(https://img13.360buyimg.com/imagetools/jfs/t1/183676/26/30290/371/63836011E35d006ca/e574e3cf42ececed.png)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-show-desc.",[1],"selected:before{background-position-y:0}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-show-text-change{position:absolute;top:",[0,16],";right:",[0,16],";font-size:",[0,20],";color:#000}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"reward-show-text{margin-top:",[0,16],";padding:",[0,10]," ",[0,24],";font-size:",[0,22],";font-weight:600;color:#393939;background:#fff;border-radius:",[0,26],"}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-btn{position:relative;margin-top:",[0,42],";width:",[0,456],";padding:",[0,20]," 0;background:linear-gradient(141deg,#ffbe40,#fa2c19);border-radius:",[0,45],";box-shadow:0 ",[0,3]," ",[0,13]," 0 rgba(250,44,25,.32),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6);font-size:",[0,36],";font-weight:600;text-align:center;color:#fff;-webkit-animation:moveUpEnter .6s ease;animation:moveUpEnter .6s ease}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"result-btn .",[1],"result-free-tips{position:absolute;top:",[0,-16],";right:0;padding:",[0,4]," ",[0,14],";background:#fcf72c;border-radius:",[0,20]," ",[0,20]," ",[0,20]," 0;font-size:",[0,20],";color:#000}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"close-btn{position:absolute;height:",[0,44],";width:",[0,44],";top:",[0,-64],";right:",[0,-64],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png)}\n.",[1],"lottery-mask .",[1],"reward-result .",[1],"lucky-king-flag-anim{position:absolute;width:",[0,465],";height:",[0,153],";top:",[0,180],";left:150%;background:50%/contain no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/139123/1/32419/11002/638b0981E799b73bc/48ff524b3e83727f.png);-webkit-animation:move-right-to-left 8s linear;animation:move-right-to-left 8s linear}\n.",[1],"lottery-mask-bg .",[1],"fireworks{position:absolute;z-index:2;width:",[0,480],";height:",[0,480],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/206976/4/27639/29418/638425a8E6b46c244/e4199c69f3f8c7b2.png);-webkit-animation:zoomOutEnter .6s cubic-bezier(.175,.885,.32,1.275);animation:zoomOutEnter .6s cubic-bezier(.175,.885,.32,1.275)}\n.",[1],"lottery-mask-bg .",[1],"fireworks.",[1],"top{left:",[0,-138],";top:0}\n.",[1],"lottery-mask-bg .",[1],"fireworks.",[1],"bottom{right:",[0,-220],";bottom:",[0,92],"}\n.",[1],"lottery-mask-bg .",[1],"hand{position:absolute;bottom:",[0,-34],";z-index:1;width:",[0,246],";height:",[0,268],";background:50%/contain no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/164421/8/29393/14478/638425a6Ea9a4e750/c477df807a40a2db.png)}\n.",[1],"lottery-mask-bg .",[1],"hand.",[1],"left{left:",[0,-8],";-webkit-transform:rotateY(180deg);transform:rotateY(180deg);-webkit-animation:moveUpRightEnter .6s ease;animation:moveUpRightEnter .6s ease}\n.",[1],"lottery-mask-bg .",[1],"hand.",[1],"right{right:",[0,-8],";-webkit-animation:moveUpLeftEnter .6s ease;animation:moveUpLeftEnter .6s ease}\n@-webkit-keyframes zoomOutEnter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes zoomOutEnter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes moveDownEnter{0%{-webkit-transform:translateY(",[0,-100],");transform:translateY(",[0,-100],");opacity:0}\nto{-webkit-transform:translateY(0);transform:translateY(0);opacity:1}\n}@keyframes moveDownEnter{0%{-webkit-transform:translateY(",[0,-100],");transform:translateY(",[0,-100],");opacity:0}\nto{-webkit-transform:translateY(0);transform:translateY(0);opacity:1}\n}@-webkit-keyframes moveUpLeftEnter{0%{-webkit-transform:translate(",[0,200],",",[0,200],");transform:translate(",[0,200],",",[0,200],");opacity:0}\nto{-webkit-transform:translateY(0);transform:translateY(0);opacity:1}\n}@keyframes moveUpLeftEnter{0%{-webkit-transform:translate(",[0,200],",",[0,200],");transform:translate(",[0,200],",",[0,200],");opacity:0}\nto{-webkit-transform:translateY(0);transform:translateY(0);opacity:1}\n}@-webkit-keyframes moveUpRightEnter{0%{-webkit-transform:rotateY(180deg) translate(",[0,200],",",[0,200],");transform:rotateY(180deg) translate(",[0,200],",",[0,200],");opacity:0}\nto{-webkit-transform:rotateY(180deg) translateY(0);transform:rotateY(180deg) translateY(0);opacity:1}\n}@keyframes moveUpRightEnter{0%{-webkit-transform:rotateY(180deg) translate(",[0,200],",",[0,200],");transform:rotateY(180deg) translate(",[0,200],",",[0,200],");opacity:0}\nto{-webkit-transform:rotateY(180deg) translateY(0);transform:rotateY(180deg) translateY(0);opacity:1}\n}@-webkit-keyframes rotateYEnter{0%{-webkit-transform:rotateY(90deg);transform:rotateY(90deg);opacity:0}\nto{-webkit-transform:rotateY(0);transform:rotateY(0);opacity:1}\n}@keyframes rotateYEnter{0%{-webkit-transform:rotateY(90deg);transform:rotateY(90deg);opacity:0}\nto{-webkit-transform:rotateY(0);transform:rotateY(0);opacity:1}\n}@-webkit-keyframes move-right-to-left{to{left:-150%}\n}@keyframes move-right-to-left{to{left:-150%}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxss"});
}$gwx73_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_6 || [];
function gz$gwx73_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([3,'modal-mask'])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([3,'modal-title'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,2]])
Z([3,'红包'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,4]])
Z([3,'优惠券'])
Z([3,'modal-icon'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,2]])
Z([3,'reward-red-packet'])
Z([3,'amount'])
Z([a,[3,' '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,0]],[1,'￥'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,4]])
Z([3,'reward-coupon'])
Z(z[13])
Z([a,z[14][1],z[14][2]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,'券']]])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'quota']])
Z([3,'desc'])
Z([a,[3,'满'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'quota']],[3,'可用']])
Z(z[21])
Z(z[22])
Z([3,'神秘优惠券'])
Z([3,'modal-desc'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardBeginTime']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardEndTime']]]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardLimitStr']]]])
Z(z[8])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardBeginTime']])
Z([3,'desc-line'])
Z([3,'name'])
Z([3,'·生效日期：'])
Z([3,'value'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardBeginTime']]])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardEndTime']])
Z(z[31])
Z(z[32])
Z([3,'·失效日期：'])
Z(z[34])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardEndTime']]])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardLimitStr']])
Z(z[31])
Z(z[32])
Z([3,'·使用说明：'])
Z(z[34])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardLimitStr']]])
Z([3,'closePanel'])
Z([3,'modal-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_6=true;
var x=['./pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_6_1()
var fCJ=_v()
_(r,fCJ)
if(_oz(z,0,e,s,gg)){fCJ.wxVkey=1
var cDJ=_n('view')
_rz(z,cDJ,'class',1,e,s,gg)
var hEJ=_n('view')
_rz(z,hEJ,'class',2,e,s,gg)
_(cDJ,hEJ)
var oFJ=_mz(z,'view',['bindanimationend',3,'class',1],[],e,s,gg)
var cGJ=_n('view')
_rz(z,cGJ,'class',5,e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,6,e,s,gg)){oHJ.wxVkey=1
var aJJ=_n('text')
var tKJ=_oz(z,7,e,s,gg)
_(aJJ,tKJ)
_(oHJ,aJJ)
}
var lIJ=_v()
_(cGJ,lIJ)
if(_oz(z,8,e,s,gg)){lIJ.wxVkey=1
var eLJ=_n('text')
var bMJ=_oz(z,9,e,s,gg)
_(eLJ,bMJ)
_(lIJ,eLJ)
}
oHJ.wxXCkey=1
lIJ.wxXCkey=1
_(oFJ,cGJ)
var oNJ=_n('view')
_rz(z,oNJ,'class',10,e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,11,e,s,gg)){xOJ.wxVkey=1
var oPJ=_n('view')
_rz(z,oPJ,'class',12,e,s,gg)
var fQJ=_n('view')
_rz(z,fQJ,'class',13,e,s,gg)
var cRJ=_oz(z,14,e,s,gg)
_(fQJ,cRJ)
var hSJ=_n('text')
var oTJ=_oz(z,15,e,s,gg)
_(hSJ,oTJ)
_(fQJ,hSJ)
_(oPJ,fQJ)
_(xOJ,oPJ)
}
else if(_oz(z,16,e,s,gg)){xOJ.wxVkey=2
var cUJ=_n('view')
_rz(z,cUJ,'class',17,e,s,gg)
var lWJ=_n('view')
_rz(z,lWJ,'class',18,e,s,gg)
var aXJ=_oz(z,19,e,s,gg)
_(lWJ,aXJ)
var tYJ=_n('text')
var eZJ=_oz(z,20,e,s,gg)
_(tYJ,eZJ)
_(lWJ,tYJ)
_(cUJ,lWJ)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,21,e,s,gg)){oVJ.wxVkey=1
var b1J=_n('view')
_rz(z,b1J,'class',22,e,s,gg)
var o2J=_oz(z,23,e,s,gg)
_(b1J,o2J)
_(oVJ,b1J)
}
else{oVJ.wxVkey=2
var x3J=_n('view')
_rz(z,x3J,'class',25,e,s,gg)
var o4J=_oz(z,26,e,s,gg)
_(x3J,o4J)
_(oVJ,x3J)
}
oVJ.wxXCkey=1
_(xOJ,cUJ)
}
xOJ.wxXCkey=1
_(oFJ,oNJ)
var f5J=_mz(z,'view',['class',27,'hidden',1],[],e,s,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,29,e,s,gg)){c6J.wxVkey=1
var o8J=_v()
_(c6J,o8J)
if(_oz(z,30,e,s,gg)){o8J.wxVkey=1
var o0J=_n('view')
_rz(z,o0J,'class',31,e,s,gg)
var lAK=_n('text')
_rz(z,lAK,'class',32,e,s,gg)
var aBK=_oz(z,33,e,s,gg)
_(lAK,aBK)
_(o0J,lAK)
var tCK=_n('text')
_rz(z,tCK,'class',34,e,s,gg)
var eDK=_oz(z,35,e,s,gg)
_(tCK,eDK)
_(o0J,tCK)
_(o8J,o0J)
}
var c9J=_v()
_(c6J,c9J)
if(_oz(z,36,e,s,gg)){c9J.wxVkey=1
var bEK=_n('view')
_rz(z,bEK,'class',37,e,s,gg)
var oFK=_n('text')
_rz(z,oFK,'class',38,e,s,gg)
var xGK=_oz(z,39,e,s,gg)
_(oFK,xGK)
_(bEK,oFK)
var oHK=_n('text')
_rz(z,oHK,'class',40,e,s,gg)
var fIK=_oz(z,41,e,s,gg)
_(oHK,fIK)
_(bEK,oHK)
_(c9J,bEK)
}
o8J.wxXCkey=1
c9J.wxXCkey=1
}
var h7J=_v()
_(f5J,h7J)
if(_oz(z,42,e,s,gg)){h7J.wxVkey=1
var cJK=_n('view')
_rz(z,cJK,'class',43,e,s,gg)
var hKK=_n('text')
_rz(z,hKK,'class',44,e,s,gg)
var oLK=_oz(z,45,e,s,gg)
_(hKK,oLK)
_(cJK,hKK)
var cMK=_n('text')
_rz(z,cMK,'class',46,e,s,gg)
var oNK=_oz(z,47,e,s,gg)
_(cMK,oNK)
_(cJK,cMK)
_(h7J,cJK)
}
c6J.wxXCkey=1
h7J.wxXCkey=1
_(oFJ,f5J)
var lOK=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
_(oFJ,lOK)
_(cDJ,oFJ)
_(fCJ,cDJ)
}
fCJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'] = [$gwx73_XC_6, './pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'] = $gwx73_XC_6( './pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxss'] = setCssToHead([".",[1],"modal{position:fixed;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"modal,.",[1],"modal-mask{top:0;right:0;left:0;bottom:0}\n.",[1],"modal-mask{background-color:rgba(0,0,0,.7);position:absolute;z-index:0}\n.",[1],"modal-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box;width:",[0,506],";background:linear-gradient(136deg,#fff,#ffe3ce);border-radius:",[0,8],";box-shadow:0 ",[0,6]," ",[0,13]," ",[0,8]," rgba(102,96,96,.58)}\n.",[1],"modal-title{margin-top:",[0,24],";text-align:center;font-size:",[0,36],";font-weight:600;color:#000}\n.",[1],"modal-icon{margin-top:",[0,12],";font-family:JDZH-Regular}\n.",[1],"modal-icon .",[1],"reward-red-packet{position:relative;box-sizing:border-box;padding:",[0,10],";margin-top:",[0,-14],";height:",[0,290],";width:",[0,222],";color:#fff;background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/115459/29/30693/13941/6385f7baE6e3b51b5/450488f90268855a.png)}\n.",[1],"modal-icon .",[1],"reward-red-packet .",[1],"amount{position:absolute;text-align:center;font-size:",[0,40],";bottom:",[0,58],";left:0;right:0}\n.",[1],"modal-icon .",[1],"reward-red-packet .",[1],"amount\x3ewx-text{font-size:",[0,58],"}\n.",[1],"modal-icon .",[1],"reward-coupon{width:",[0,256],";height:",[0,220],";background:50%/contain no-repeat url(https://img12.360buyimg.com/imagetools/jfs/t1/210067/14/28683/5215/6385f7baE500489c7/ddf18d8e5653238b.png);color:#fff;text-align:center;margin-bottom:",[0,38],"}\n.",[1],"modal-icon .",[1],"reward-coupon .",[1],"amount{font-size:",[0,36],"}\n.",[1],"modal-icon .",[1],"reward-coupon .",[1],"amount\x3ewx-text{font-size:",[0,96],"}\n.",[1],"modal-icon .",[1],"reward-coupon .",[1],"desc{margin-top:",[0,8],";font-size:",[0,40],"}\n.",[1],"modal-desc{box-sizing:border-box;position:relative;width:100%;min-height:",[0,200],";background:#fcfcfc;background:linear-gradient(178.33deg,#fcfcfc,#dad7d7);border-top:",[0,2]," solid rgba(227,10,238,.5);padding:",[0,20],";font-size:",[0,22],";border-radius:0 0 ",[0,8]," ",[0,8],"}\n.",[1],"modal-desc:before{box-sizing:border-box;display:block;content:\x22\\200b\x22;position:absolute;left:50%;top:",[0,-8],";width:",[0,16],";height:",[0,16],";background:#fcfcfc;-webkit-transform:translateX(",[0,-8],") rotate(45deg);transform:translateX(",[0,-8],") rotate(45deg);border-color:rgba(227,10,238,.5) transparent transparent rgba(227,10,238,.5);border-style:solid;border-width:",[0,2],"}\n.",[1],"modal-desc .",[1],"desc-line{margin-bottom:",[0,10],"}\n.",[1],"modal-desc .",[1],"desc-line .",[1],"name{color:#000}\n.",[1],"modal-desc .",[1],"desc-line .",[1],"value{color:#666}\n.",[1],"modal-close{position:absolute;height:",[0,44],";width:",[0,44],";bottom:",[0,-84],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png)}\n.",[1],"modal.",[1],"enter .",[1],"modal-container{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both}\n.",[1],"modal.",[1],"out .",[1],"modal-container{-webkit-animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both;animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both}\n@-webkit-keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}@keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxss:1:1667)",{path:"./pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxss"});
}$gwx73_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_7 || [];
function gz$gwx73_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'open']])
Z([a,[3,'lottery-times-dialog '],[[2,'?:'],[[7],[3,'show']],[1,'showed'],[1,'']]])
Z([3,'closePanel'])
Z([3,'mask'])
Z([3,'onTransitionend'])
Z([3,'select-panel'])
Z([3,'panel-title'])
Z([3,'请选择'])
Z([3,'btn double-btn'])
Z([a,[3,'￥'],[[2,'*'],[[7],[3,'poolPrice']],[1,2]],[3,' 好运二发不重']])
Z([3,'onChange'])
Z([3,'btn once-btn'])
Z([1,false])
Z([1,1])
Z([a,z[9][1],[[7],[3,'poolPrice']],[3,' 好运来一发']])
Z([[7],[3,'hasFree']])
Z(z[10])
Z([3,'btn free-btn'])
Z([1,true])
Z(z[13])
Z([3,'使用1分抽奖机会'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_7=true;
var x=['./pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_7_1()
var tQK=_v()
_(r,tQK)
if(_oz(z,0,e,s,gg)){tQK.wxVkey=1
var eRK=_mz(z,'view',['catchmove',-1,'class',1],[],e,s,gg)
var bSK=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(eRK,bSK)
var oTK=_mz(z,'view',['bindtransitionend',4,'class',1],[],e,s,gg)
var oVK=_n('view')
_rz(z,oVK,'class',6,e,s,gg)
var fWK=_oz(z,7,e,s,gg)
_(oVK,fWK)
_(oTK,oVK)
var cXK=_n('view')
_rz(z,cXK,'class',8,e,s,gg)
var hYK=_oz(z,9,e,s,gg)
_(cXK,hYK)
_(oTK,cXK)
var oZK=_mz(z,'view',['bindtap',10,'class',1,'data-free-mark',2,'data-times',3],[],e,s,gg)
var c1K=_oz(z,14,e,s,gg)
_(oZK,c1K)
_(oTK,oZK)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,15,e,s,gg)){xUK.wxVkey=1
var o2K=_mz(z,'view',['bindtap',16,'class',1,'data-free-mark',2,'data-times',3],[],e,s,gg)
var l3K=_oz(z,20,e,s,gg)
_(o2K,l3K)
_(xUK,o2K)
}
xUK.wxXCkey=1
_(eRK,oTK)
_(tQK,eRK)
}
tQK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'] = [$gwx73_XC_7, './pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'] = $gwx73_XC_7( './pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxss'] = setCssToHead([".",[1],"lottery-times-dialog{position:fixed;top:0;right:0;left:0;bottom:0;z-index:999}\n.",[1],"lottery-times-dialog .",[1],"mask{background-color:rgba(0,0,0,.6);position:absolute;top:0;right:0;left:0;bottom:0;z-index:0}\n.",[1],"lottery-times-dialog .",[1],"select-panel{position:absolute;right:0;left:0;bottom:0;z-index:1;background-color:#fff;border-radius:",[0,30]," ",[0,30]," 0 0;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;-webkit-flex-direction:column;flex-direction:column;padding-bottom:env(safe-area-inset-bottom);-webkit-transform:translateY(100%);transform:translateY(100%);transition:-webkit-transform .3s ease;transition:transform .3s ease;transition:transform .3s ease,-webkit-transform .3s ease}\n.",[1],"lottery-times-dialog .",[1],"select-panel .",[1],"panel-title{padding:",[0,54]," ",[0,36]," ",[0,50],";line-height:",[0,50],";font-size:",[0,36],";font-weight:600;color:#282828}\n.",[1],"lottery-times-dialog .",[1],"select-panel .",[1],"btn{padding:",[0,24],";width:",[0,510],";border-radius:",[0,50],";box-shadow:0 ",[0,3]," ",[0,5]," 0 rgba(250,44,25,.32),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6);color:#fff;font-size:",[0,36],";line-height:",[0,50],";font-weight:600;text-align:center;margin-bottom:",[0,40],"}\n.",[1],"lottery-times-dialog .",[1],"select-panel .",[1],"double-btn{position:relative;background:linear-gradient(141deg,#ffbe40,#faa319);overflow:hidden;opacity:.6}\n.",[1],"lottery-times-dialog .",[1],"select-panel .",[1],"double-btn:after{content:\x22敬请期待\x22;display:block;position:absolute;font-size:",[0,20],";line-height:1.5;padding:",[0,6]," ",[0,24]," ",[0,6]," ",[0,12],";top:0;right:0;background-color:#fa2c19;border-radius:0 0 0 ",[0,20],";font-weight:400}\n.",[1],"lottery-times-dialog .",[1],"select-panel .",[1],"once-btn{background:linear-gradient(141deg,#ffbe40,#fa2c19)}\n.",[1],"lottery-times-dialog .",[1],"select-panel .",[1],"free-btn{background:#fff;border:",[0,2]," solid #ffb400;font-size:",[0,28],";font-weight:400;color:#2e2e2e}\n.",[1],"lottery-times-dialog.",[1],"showed .",[1],"select-panel{-webkit-transform:translateY(0);transform:translateY(0)}\n",],undefined,{path:"./pages/marketing/lucky-coming/components/lottery/times-panel/index.wxss"});
}$gwx73_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_8 || [];
function gz$gwx73_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideModule']]])
Z([3,'lottery_list'])
Z([3,'lottery_list_tt'])
Z([3,'\n        中奖晒单\n        '])
Z([[2,'&&'],[[7],[3,'showArea']],[[2,'>'],[[6],[[7],[3,'showArea']],[3,'length']],[1,4]]])
Z([3,'gotoList'])
Z([3,'1'])
Z([3,'全部评价'])
Z([3,'lottery_list_cnt'])
Z([3,'item'])
Z([[7],[3,'showArea']])
Z([3,'index'])
Z(z[5])
Z([3,'lottery_list_b'])
Z([3,'3'])
Z([3,'lottery_list_l'])
Z([3,'lottery_list_flex'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([3,'lottery_list_txt'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'lottery_list_r'])
Z([[6],[[7],[3,'item']],[3,'skuIcon']])
Z(z[4])
Z(z[5])
Z([3,'lottery_list_last'])
Z([3,'2'])
Z([3,'全部晒单'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_8=true;
var x=['./pages/marketing/lucky-coming/components/lotteryList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_8_1()
var t5K=_v()
_(r,t5K)
if(_oz(z,0,e,s,gg)){t5K.wxVkey=1
var e6K=_n('view')
_rz(z,e6K,'class',1,e,s,gg)
var b7K=_n('view')
_rz(z,b7K,'class',2,e,s,gg)
var x9K=_oz(z,3,e,s,gg)
_(b7K,x9K)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,4,e,s,gg)){o8K.wxVkey=1
var o0K=_mz(z,'text',['bindtap',5,'data-type',1],[],e,s,gg)
var fAL=_oz(z,7,e,s,gg)
_(o0K,fAL)
_(o8K,o0K)
}
o8K.wxXCkey=1
_(e6K,b7K)
var cBL=_n('view')
_rz(z,cBL,'class',8,e,s,gg)
var oDL=_v()
_(cBL,oDL)
var cEL=function(lGL,oFL,aHL,gg){
var eJL=_mz(z,'view',['bindtap',12,'class',1,'data-type',2],[],lGL,oFL,gg)
var bKL=_n('view')
_rz(z,bKL,'class',15,lGL,oFL,gg)
var oLL=_n('view')
_rz(z,oLL,'class',16,lGL,oFL,gg)
var xML=_n('image')
_rz(z,xML,'src',17,lGL,oFL,gg)
_(oLL,xML)
var oNL=_n('text')
var fOL=_oz(z,18,lGL,oFL,gg)
_(oNL,fOL)
_(oLL,oNL)
_(bKL,oLL)
var cPL=_n('view')
_rz(z,cPL,'class',19,lGL,oFL,gg)
var hQL=_oz(z,20,lGL,oFL,gg)
_(cPL,hQL)
_(bKL,cPL)
_(eJL,bKL)
var oRL=_mz(z,'image',['class',21,'src',1],[],lGL,oFL,gg)
_(eJL,oRL)
_(aHL,eJL)
return aHL
}
oDL.wxXCkey=2
_2z(z,10,cEL,e,s,gg,oDL,'item','index','index')
var hCL=_v()
_(cBL,hCL)
if(_oz(z,23,e,s,gg)){hCL.wxVkey=1
var cSL=_mz(z,'view',['bindtap',24,'class',1,'data-type',2],[],e,s,gg)
var oTL=_oz(z,27,e,s,gg)
_(cSL,oTL)
_(hCL,cSL)
}
hCL.wxXCkey=1
_(e6K,cBL)
_(t5K,e6K)
}
t5K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxml'] = [$gwx73_XC_8, './pages/marketing/lucky-coming/components/lotteryList/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxml'] = $gwx73_XC_8( './pages/marketing/lucky-coming/components/lotteryList/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxss'] = setCssToHead(["::-webkit-scrollbar{display:none;width:0;height:0;color:transparent}\n.",[1],"lottery_list{height:",[0,264],";background:#ffeab9;border-radius:",[0,32],";color:#000;padding:",[0,15]," 0;margin:",[0,10]," ",[0,20]," ",[0,30],";box-sizing:border-box;overflow:hidden;opacity:.91}\n.",[1],"lottery_list_tt{margin:0 0 ",[0,12]," ",[0,26],";font-size:",[0,28],";line-height:",[0,40],";height:",[0,40],";color:#666}\n.",[1],"lottery_list_tt wx-text{background:100%/",[0,26]," ",[0,26]," url(https://img20.360buyimg.com/img/jfs/t1/183632/5/31307/401/638421b9E39e54bd7/dcebb6e9dd3b82bf.png) no-repeat;font-size:",[0,24],";float:right;margin-right:",[0,20],";padding-right:",[0,35],"}\n.",[1],"lottery_list_cnt{display:-webkit-flex;display:flex;overflow-x:auto}\n.",[1],"lottery_list_last{-webkit-flex:0 0 auto;flex:0 0 auto;margin:0 ",[0,20],";font-size:",[0,21],";width:",[0,107],";height:",[0,174],";line-height:",[0,174],";text-align:center;background:#f17f00;border-radius:",[0,10],"}\n.",[1],"lottery_list_r{width:",[0,132],";height:",[0,132],"}\n.",[1],"lottery_list_b{display:-webkit-flex;display:flex;padding:",[0,16],";box-sizing:border-box;-webkit-flex-direction:row;flex-direction:row;border-radius:",[0,10],";width:",[0,568],";height:",[0,174],";margin-left:",[0,20],";background-color:#fff;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"lottery_list_l{font-size:",[0,25],";font-family:PingFang SC;font-weight:400;width:",[0,350],";color:hsla(0,0%,52.9%,.85);line-height:",[0,40],";margin-right:",[0,20],"}\n.",[1],"lottery_list_l wx-image{margin-right:",[0,8],";width:",[0,46],";height:",[0,46],";border-radius:50% 50%;-webkit-flex-shrink:0;flex-shrink:0}\n.",[1],"lottery_list_txt{margin-top:",[0,19],";color:rgba(0,0,0,.85);overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.",[1],"lottery_list_flex{display:-webkit-flex;display:flex;vertical-align:middle;-webkit-flex-direction:row;flex-direction:row;overflow:hidden}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/lucky-coming/components/lotteryList/index.wxss:1:1349)",{path:"./pages/marketing/lucky-coming/components/lotteryList/index.wxss"});
}$gwx73_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_9 || [];
function gz$gwx73_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([3,'modal-mask'])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([[7],[3,'showTopTitle']])
Z([3,'modal-top-title'])
Z([3,'modal-title'])
Z([a,[[7],[3,'showTitle']]])
Z([a,[3,'modal-icon '],[[7],[3,'icon']]])
Z([3,'onClick'])
Z([3,'modal-btn'])
Z([a,[[7],[3,'btnText']]])
Z([3,'closePanel'])
Z([3,'modal-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_9=true;
var x=['./pages/marketing/lucky-coming/components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_9_1()
var aVL=_v()
_(r,aVL)
if(_oz(z,0,e,s,gg)){aVL.wxVkey=1
var tWL=_n('view')
_rz(z,tWL,'class',1,e,s,gg)
var eXL=_n('view')
_rz(z,eXL,'class',2,e,s,gg)
_(tWL,eXL)
var bYL=_mz(z,'view',['bindanimationend',3,'class',1],[],e,s,gg)
var oZL=_v()
_(bYL,oZL)
if(_oz(z,5,e,s,gg)){oZL.wxVkey=1
var x1L=_n('view')
_rz(z,x1L,'class',6,e,s,gg)
_(oZL,x1L)
}
var o2L=_n('view')
_rz(z,o2L,'class',7,e,s,gg)
var f3L=_n('text')
var c4L=_oz(z,8,e,s,gg)
_(f3L,c4L)
_(o2L,f3L)
_(bYL,o2L)
var h5L=_n('view')
_rz(z,h5L,'class',9,e,s,gg)
_(bYL,h5L)
var o6L=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var c7L=_n('text')
var o8L=_oz(z,12,e,s,gg)
_(c7L,o8L)
_(o6L,c7L)
_(bYL,o6L)
var l9L=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
_(bYL,l9L)
oZL.wxXCkey=1
_(tWL,bYL)
_(aVL,tWL)
}
aVL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/modal/modal.wxml'] = [$gwx73_XC_9, './pages/marketing/lucky-coming/components/modal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/modal/modal.wxml'] = $gwx73_XC_9( './pages/marketing/lucky-coming/components/modal/modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/modal/modal.wxss'] = setCssToHead([".",[1],"modal{position:fixed;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"modal,.",[1],"modal-mask{top:0;right:0;left:0;bottom:0}\n.",[1],"modal-mask{background-color:rgba(0,0,0,.7);position:absolute;z-index:0}\n.",[1],"modal-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box;width:",[0,506],";padding:",[0,50]," ",[0,30],";background:linear-gradient(138deg,#fff,#ffe3ce);border-radius:",[0,32]," ",[0,32]," ",[0,50]," ",[0,50],"}\n.",[1],"modal-top-title{position:absolute;top:",[0,-166],";width:",[0,468],";height:",[0,131],";background:top/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/81241/22/25103/24226/64144cdeF883098c3/0f84ce7f33f35a62.png)}\n.",[1],"modal-title{text-align:center;font-size:",[0,30],";font-weight:600;color:#000}\n.",[1],"modal-icon{display:none;margin-top:",[0,12],";width:",[0,280],";height:",[0,280],";background:50%/contain no-repeat}\n.",[1],"modal-icon.",[1],"close{display:block;margin-right:",[0,-36],";background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/170648/15/32601/75970/63806061E7490edd3/d2a849dfbc37f1b7.png)}\n.",[1],"modal-icon.",[1],"wait{display:block;margin-right:",[0,-30],";background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/139043/1/31811/61186/63857c31E953583cb/2a4d2261ea90f30a.png)}\n.",[1],"modal-icon.",[1],"nologin{display:block;margin-right:",[0,-30],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/184317/8/33398/14702/641c045cFd5400f76/20a3a57a505a379c.png)}\n.",[1],"modal-btn{box-sizing:border-box;width:",[0,356],";padding:",[0,20],";margin-top:",[0,24],";background:linear-gradient(270deg,#ff404f,#fa2c19);border-radius:",[0,44],";font-size:",[0,32],";font-weight:600;color:#fff;text-align:center}\n.",[1],"modal-close{position:absolute;height:",[0,44],";width:",[0,44],";bottom:",[0,-84],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png)}\n.",[1],"modal.",[1],"enter .",[1],"modal-container{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both}\n.",[1],"modal.",[1],"out .",[1],"modal-container{-webkit-animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both;animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both}\n@-webkit-keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}@keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/modal/modal.wxss"});
}$gwx73_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_10 || [];
function gz$gwx73_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'resource-box'])
Z([3,'handleClickToUrl'])
Z([3,'resource-banner'])
Z([3,'resourceImageLoad'])
Z([3,'resource-banner-img'])
Z([3,'aspectFit'])
Z([[2,'&&'],[[7],[3,'resourceInfo']],[[6],[[7],[3,'resourceInfo']],[3,'resourceImg']]])
Z([a,[3,'display: '],[[2,'?:'],[[7],[3,'isShowImage']],[1,'block'],[1,'none']]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_10=true;
var x=['./pages/marketing/lucky-coming/components/resourceBanner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_10_1()
var tAM=_n('view')
_rz(z,tAM,'class',0,e,s,gg)
var eBM=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var bCM=_mz(z,'image',['bindload',3,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(eBM,bCM)
_(tAM,eBM)
_(r,tAM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/resourceBanner/index.wxml'] = [$gwx73_XC_10, './pages/marketing/lucky-coming/components/resourceBanner/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/resourceBanner/index.wxml'] = $gwx73_XC_10( './pages/marketing/lucky-coming/components/resourceBanner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/resourceBanner/index.wxss'] = setCssToHead([".",[1],"resource-banner-img{width:",[0,710],";height:",[0,180],";border-radius:",[0,32],";margin:0 ",[0,20]," ",[0,20],"}\n",],undefined,{path:"./pages/marketing/lucky-coming/components/resourceBanner/index.wxss"});
}$gwx73_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_11 || [];
function gz$gwx73_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([3,'modal-mask'])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([[2,'?:'],[[7],[3,'bgImg']],[[2,'+'],[[2,'+'],[1,'background-image:url('],[[7],[3,'bgImg']]],[1,');']],[1,'']])
Z([3,'closePanel'])
Z([3,'modal-btn'])
Z(z[6])
Z([3,'modal-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_11=true;
var x=['./pages/marketing/lucky-coming/components/retainModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_11_1()
var xEM=_v()
_(r,xEM)
if(_oz(z,0,e,s,gg)){xEM.wxVkey=1
var oFM=_n('view')
_rz(z,oFM,'class',1,e,s,gg)
var fGM=_n('view')
_rz(z,fGM,'class',2,e,s,gg)
_(oFM,fGM)
var cHM=_mz(z,'view',['bindanimationend',3,'class',1,'style',2],[],e,s,gg)
var hIM=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
_(cHM,hIM)
var oJM=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
_(cHM,oJM)
_(oFM,cHM)
_(xEM,oFM)
}
xEM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxml'] = [$gwx73_XC_11, './pages/marketing/lucky-coming/components/retainModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxml'] = $gwx73_XC_11( './pages/marketing/lucky-coming/components/retainModal/modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxss'] = setCssToHead([".",[1],"modal{position:fixed;z-index:999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"modal,.",[1],"modal-mask{top:0;right:0;left:0;bottom:0}\n.",[1],"modal-mask{background-color:rgba(0,0,0,.7);position:absolute;z-index:0}\n.",[1],"modal-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;z-index:2;box-sizing:border-box;width:",[0,506],";height:",[0,644],";background:linear-gradient(138deg,#fff,#ffe3ce);border-radius:",[0,32]," ",[0,32]," ",[0,50]," ",[0,50],";background-size:contain;background-repeat:no-repeat;background-position:50%}\n.",[1],"modal-btn{box-sizing:border-box;position:absolute;bottom:0;width:100%;height:",[0,180],";border-radius:",[0,44],";font-size:",[0,32],";font-weight:600;color:#fff;text-align:center}\n.",[1],"modal-close{position:absolute;height:",[0,44],";width:",[0,44],";bottom:",[0,-84],";background:50%/contain no-repeat url(https://img10.360buyimg.com/imagetools/jfs/t1/161905/1/33117/840/63857826Ed4c51e6d/31dcaa1868bbc1eb.png)}\n.",[1],"modal.",[1],"enter .",[1],"modal-container{-webkit-animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both;animation:enter .3s cubic-bezier(.175,.885,.32,1.275) .1s both}\n.",[1],"modal.",[1],"out .",[1],"modal-container{-webkit-animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both;animation:out .3s cubic-bezier(.6,-.28,.735,.045) .1s both}\n@-webkit-keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@keyframes enter{0%{-webkit-transform:scale(0);transform:scale(0);opacity:0}\nto{-webkit-transform:scale(1);transform:scale(1);opacity:1}\n}@-webkit-keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}@keyframes out{0%{-webkit-transform:scale(1);transform:scale(1);opacity:1}\nto{-webkit-transform:scale(0);transform:scale(0);opacity:0}\n}",],undefined,{path:"./pages/marketing/lucky-coming/components/retainModal/modal.wxss"});
}$gwx73_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_12 || [];
function gz$gwx73_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'publicity-container'])
Z([3,'publicity-title'])
Z([3,'handleTapRule'])
Z([3,'rule-container'])
Z([3,'btn-hover'])
Z([3,'rule-title'])
Z([a,[[2,'||'],[[6],[[7],[3,'props']],[3,'ruleText']],[[6],[[7],[3,'TEXT']],[3,'RULE_TEXT']]]])
Z([3,'rule-icon'])
Z([3,'aspectFit'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/195725/16/31185/937/637dd97dE00141406/6961ea6f93306476.png'])
Z([3,'handleTapRecords'])
Z([3,'publicity-records'])
Z(z[4])
Z([a,[[6],[[7],[3,'TEXT']],[3,'RECORDS']]])
Z([a,[3,'publicity-winner '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'props']],[3,'luckyKing']],[[2,'&&'],[[6],[[7],[3,'props']],[3,'winUser']],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,0]]]],[1,'has-content'],[1,'']]])
Z([3,'publicity-bg'])
Z([[6],[[7],[3,'props']],[3,'luckyKing']])
Z([3,'publicity-king'])
Z([3,'winner-info'])
Z([3,'winner-avatar'])
Z([3,'winner-crown'])
Z(z[8])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/213514/34/24053/5158/637dd9b1E89eaaf6a/a5b9c036a4ac8d59.png'])
Z([3,'winner-image'])
Z(z[8])
Z([[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'userIcon']])
Z([3,'winner-tag'])
Z([a,[[6],[[7],[3,'TEXT']],[3,'TAG_KING']]])
Z([3,'winner-column'])
Z([3,'winner-name'])
Z([a,[[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'nickName']]])
Z([[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'winTime']])
Z([3,'winner-text'])
Z([a,[[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'winTime']],[[6],[[7],[3,'TEXT']],[3,'WIN']],[[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'skuName']]])
Z([3,'winner-prize'])
Z(z[8])
Z([[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'skuIcon']])
Z([[2,'&&'],[[6],[[7],[3,'props']],[3,'winUser']],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,0]]])
Z([[7],[3,'autoplay']])
Z([3,'winner-swiper'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,2]],[1,2.2],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']]])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,2]],[[7],[3,'duration']],[1,500]])
Z([3,'linear'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,2]],[[7],[3,'interval']],[1,500]])
Z([3,'i'])
Z([[6],[[7],[3,'props']],[3,'winUser']])
Z([3,'*this'])
Z([3,'swiper-item'])
Z([a,[3,'winner-item swiper-type'],[[2,'%'],[[7],[3,'i']],[1,3]]])
Z([3,'user-icon'])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'userIcon']])
Z([[6],[[7],[3,'item']],[3,'winTime']])
Z([3,'win-info'])
Z([a,[[6],[[7],[3,'item']],[3,'winTime']],z[33][2],[[6],[[7],[3,'item']],[3,'skuName']]])
Z([[6],[[7],[3,'item']],[3,'isUserKing']])
Z([3,'win-tag'])
Z([a,z[27][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_12=true;
var x=['./pages/marketing/lucky-coming/components/winner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_12_1()
var oLM=_n('view')
_rz(z,oLM,'class',0,e,s,gg)
var lMM=_n('view')
_rz(z,lMM,'class',1,e,s,gg)
var aNM=_mz(z,'view',['bind:tap',2,'class',1,'hoverClass',2],[],e,s,gg)
var tOM=_n('text')
_rz(z,tOM,'class',5,e,s,gg)
var ePM=_oz(z,6,e,s,gg)
_(tOM,ePM)
_(aNM,tOM)
var bQM=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(aNM,bQM)
_(lMM,aNM)
var oRM=_mz(z,'view',['bind:tap',10,'class',1,'hoverClass',2],[],e,s,gg)
var xSM=_oz(z,13,e,s,gg)
_(oRM,xSM)
_(lMM,oRM)
_(oLM,lMM)
var oTM=_n('view')
_rz(z,oTM,'class',14,e,s,gg)
var hWM=_n('view')
_rz(z,hWM,'class',15,e,s,gg)
_(oTM,hWM)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,16,e,s,gg)){fUM.wxVkey=1
var oXM=_n('view')
_rz(z,oXM,'class',17,e,s,gg)
var cYM=_n('view')
_rz(z,cYM,'class',18,e,s,gg)
var oZM=_n('view')
_rz(z,oZM,'class',19,e,s,gg)
var l1M=_mz(z,'image',['class',20,'mode',1,'src',2],[],e,s,gg)
_(oZM,l1M)
var a2M=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(oZM,a2M)
var t3M=_n('view')
_rz(z,t3M,'class',26,e,s,gg)
var e4M=_oz(z,27,e,s,gg)
_(t3M,e4M)
_(oZM,t3M)
_(cYM,oZM)
var b5M=_n('view')
_rz(z,b5M,'class',28,e,s,gg)
var x7M=_n('view')
_rz(z,x7M,'class',29,e,s,gg)
var o8M=_oz(z,30,e,s,gg)
_(x7M,o8M)
_(b5M,x7M)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,31,e,s,gg)){o6M.wxVkey=1
var f9M=_n('view')
_rz(z,f9M,'class',32,e,s,gg)
var c0M=_oz(z,33,e,s,gg)
_(f9M,c0M)
_(o6M,f9M)
}
o6M.wxXCkey=1
_(cYM,b5M)
_(oXM,cYM)
var hAN=_mz(z,'image',['class',34,'mode',1,'src',2],[],e,s,gg)
_(oXM,hAN)
_(fUM,oXM)
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,37,e,s,gg)){cVM.wxVkey=1
var oBN=_mz(z,'swiper',['circular',-1,'autoplay',38,'class',1,'displayMultipleItems',2,'duration',3,'easingFunction',4,'interval',5],[],e,s,gg)
var cCN=_v()
_(oBN,cCN)
var oDN=function(aFN,lEN,tGN,gg){
var bIN=_n('swiper-item')
_rz(z,bIN,'class',47,aFN,lEN,gg)
var oJN=_n('view')
_rz(z,oJN,'class',48,aFN,lEN,gg)
var fMN=_mz(z,'image',['class',49,'mode',1,'src',2],[],aFN,lEN,gg)
_(oJN,fMN)
var xKN=_v()
_(oJN,xKN)
if(_oz(z,52,aFN,lEN,gg)){xKN.wxVkey=1
var cNN=_n('text')
_rz(z,cNN,'class',53,aFN,lEN,gg)
var hON=_oz(z,54,aFN,lEN,gg)
_(cNN,hON)
_(xKN,cNN)
}
var oLN=_v()
_(oJN,oLN)
if(_oz(z,55,aFN,lEN,gg)){oLN.wxVkey=1
var oPN=_n('view')
_rz(z,oPN,'class',56,aFN,lEN,gg)
var cQN=_oz(z,57,aFN,lEN,gg)
_(oPN,cQN)
_(oLN,oPN)
}
xKN.wxXCkey=1
oLN.wxXCkey=1
_(bIN,oJN)
_(tGN,bIN)
return tGN
}
cCN.wxXCkey=2
_2z(z,45,oDN,e,s,gg,cCN,'item','i','*this')
_(cVM,oBN)
}
fUM.wxXCkey=1
cVM.wxXCkey=1
_(oLM,oTM)
_(r,oLM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/winner/index.wxml'] = [$gwx73_XC_12, './pages/marketing/lucky-coming/components/winner/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/winner/index.wxml'] = $gwx73_XC_12( './pages/marketing/lucky-coming/components/winner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/components/winner/index.wxss'] = setCssToHead([".",[1],"publicity-container{background:linear-gradient(90deg,#ff1900,#ff9d00);border-radius:",[0,23],";box-shadow:inset 0 ",[0,1]," ",[0,3]," ",[0,2]," rgba(255,254,254,.5);-webkit-filter:blur(0);filter:blur(0);margin:0 ",[0,28],"}\n.",[1],"publicity-title{display:-webkit-flex;display:flex;padding:",[0,17]," ",[0,26]," ",[0,17]," ",[0,45],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"publicity-title,.",[1],"rule-container{-webkit-align-items:center;align-items:center}\n.",[1],"rule-container{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"rule-title{font-size:",[0,28],";font-weight:600;height:",[0,40],";color:#fff;max-width:",[0,480],";text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n.",[1],"rule-icon{width:",[0,26],";height:",[0,26],";margin:0 ",[0,13],";background:#fff;border-radius:",[0,13],"}\n.",[1],"publicity-records{font-size:",[0,22],";font-weight:400;color:#fff}\n.",[1],"publicity-winner{border-radius:",[0,20],";position:relative}\n.",[1],"publicity-winner.",[1],"has-content{padding-bottom:",[0,13],"}\n.",[1],"publicity-bg{background:linear-gradient(202.6deg,rgba(255,204,139,.8),hsla(0,0%,100%,.8) 48%,rgba(255,228,172,.8));border-radius:",[0,16],";-webkit-filter:blur(",[0,6],");filter:blur(",[0,6],");position:absolute;top:0;bottom:0;left:0;right:0;z-index:-1}\n.",[1],"publicity-king{-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,20],"}\n.",[1],"publicity-king,.",[1],"winner-avatar,.",[1],"winner-info{display:-webkit-flex;display:flex}\n.",[1],"winner-avatar{position:relative;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;padding:0 ",[0,8],"}\n.",[1],"winner-crown{width:",[0,58],";height:",[0,58],";margin:",[0,-18]," 0 ",[0,-20],"}\n.",[1],"winner-image{width:",[0,76],";height:",[0,76],";border:",[0,1]," solid #979797;border-radius:",[0,38],"}\n.",[1],"winner-tag{background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,15],";box-shadow:inset 0 ",[0,-1]," ",[0,6]," 0 hsla(0,0%,100%,.5);font-size:",[0,20],";font-weight:600;color:#fff;margin:",[0,-16]," 0 0;width:",[0,83],";text-align:center}\n.",[1],"winner-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:8px ",[0,14]," 0;font-size:",[0,24],";color:#343434}\n.",[1],"winner-name{font-weight:600}\n.",[1],"winner-name,.",[1],"winner-text{width:",[0,420],";text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n.",[1],"winner-text{font-weight:400}\n.",[1],"winner-prize{height:",[0,104],";width:",[0,104],";background:#fff;border:",[0,2]," solid #ff5b00;border-radius:",[0,16],";margin:",[0,2]," 0}\n.",[1],"winner-swiper{height:",[0,60],";border-bottom-left-radius:",[0,10],";border-bottom-right-radius:",[0,10],";overflow:hidden}\n.",[1],"swiper-type0{background:rgba(155,55,0,.57)}\n.",[1],"swiper-type1{background:rgba(255,7,0,.57)}\n.",[1],"swiper-type2{background:rgba(48,210,66,.6)}\n.",[1],"winner-item{border-radius:",[0,30],";display:-webkit-inline-flex;display:inline-flex;-webkit-align-items:center;align-items:center;margin-top:",[0,12],";margin-left:",[0,20],";padding:",[0,5],";position:relative}\n.",[1],"user-icon{width:",[0,38],";height:",[0,38],";background:#d8d8d8;border:",[0,1]," solid #979797;border-radius:",[0,21],"}\n.",[1],"win-info{font-size:",[0,22],";font-weight:400;color:#fff;padding:0 0 0 ",[0,12],";width:",[0,240],";text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n.",[1],"win-tag{position:absolute;top:",[0,-12],";right:0;font-size:",[0,18],";padding:0 ",[0,6],";color:#fff;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,15]," ",[0,26]," ",[0,26]," 0;box-shadow:inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"btn-hover{opacity:.6}\n",],undefined,{path:"./pages/marketing/lucky-coming/components/winner/index.wxss"});
}$gwx73_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_13 || [];
function gz$gwx73_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([3,'onGoHome'])
Z([3,'onNavBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'retainBgImg']])
Z([3,'closeRetainModal'])
Z([[7],[3,'showRetain']])
Z([[7],[3,'retainType']])
Z([3,'closeErrorModal'])
Z([[7],[3,'btnText']])
Z([[7],[3,'icon']])
Z([[7],[3,'showErrorModal']])
Z([[7],[3,'showTopTitle']])
Z([[7],[3,'errorTips']])
Z([3,'setAssistModal'])
Z([[7],[3,'channel']])
Z([[7],[3,'itemId']])
Z([[7],[3,'showAssistModal']])
Z([[7],[3,'assistType']])
Z([[2,'==='],[[7],[3,'subCode']],[1,0]])
Z([3,'pageInit'])
Z([3,'lucky-coming'])
Z([a,[3,'background-position: 0 calc('],[[7],[3,'navHeight']],[3,'px - 200rpx); padding-top:'],[[7],[3,'navHeight']],[3,'px;']])
Z([[7],[3,'isOnShow']])
Z(z[15])
Z([[7],[3,'enter']])
Z([[7],[3,'publicityArea']])
Z(z[15])
Z([[7],[3,'drawArea']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNewUser']])
Z([[6],[[7],[3,'controlInfo']],[3,'showNewUserGuide']])
Z([[7],[3,'resourceImg']])
Z([[7],[3,'resourceInfo']])
Z([[7],[3,'resourceUrl']])
Z(z[15])
Z(z[25])
Z([[7],[3,'showArea']])
Z([[2,'!=='],[[7],[3,'subCode']],[1,undefined]])
Z([3,'lucky-error'])
Z([3,'error-tip'])
Z([a,[[7],[3,'subCodeMsg']]])
Z([3,'error-image'])
Z([3,'aspectFit'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/170648/15/32601/75970/63806061E7490edd3/d2a849dfbc37f1b7.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_13=true;
var x=['./pages/marketing/lucky-coming/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_13_1()
var aTN=_mz(z,'nav-bar',['bindgetnavinfo',0,'bindtriggergohome',1,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
_(r,aTN)
var tUN=_mz(z,'retain-modal',['bgImg',4,'bindconfirm',1,'show',2,'type',3],[],e,s,gg)
_(r,tUN)
var eVN=_mz(z,'modal',['bindconfirm',8,'btnText',1,'icon',2,'show',3,'showTopTitle',4,'title',5],[],e,s,gg)
_(r,eVN)
var bWN=_mz(z,'assist-modal',['bindsetAssistModal',14,'channel',1,'itemId',2,'show',3,'type',4],[],e,s,gg)
_(r,bWN)
var lSN=_v()
_(r,lSN)
if(_oz(z,19,e,s,gg)){lSN.wxVkey=1
var oXN=_mz(z,'view',['bindpagedatareload',20,'class',1,'style',2],[],e,s,gg)
var xYN=_mz(z,'winner-comp',['autoplay',23,'channel',1,'enter',2,'props',3],[],e,s,gg)
_(oXN,xYN)
var oZN=_mz(z,'lottery-comp',['channel',27,'initDrawArea',1,'isLogin',2,'isNewUser',3,'showNewUserGuide',4],[],e,s,gg)
var f1N=_mz(z,'resource-banner',['resourceImg',32,'resourceInfo',1,'resourceUrl',2],[],e,s,gg)
_(oZN,f1N)
var c2N=_mz(z,'lottery-list',['channel',35,'enter',1,'props',2],[],e,s,gg)
_(oZN,c2N)
_(oXN,oZN)
_(lSN,oXN)
}
else if(_oz(z,38,e,s,gg)){lSN.wxVkey=2
var h3N=_n('view')
_rz(z,h3N,'class',39,e,s,gg)
var o4N=_n('view')
_rz(z,o4N,'class',40,e,s,gg)
var c5N=_n('text')
var o6N=_oz(z,41,e,s,gg)
_(c5N,o6N)
_(o4N,c5N)
_(h3N,o4N)
var l7N=_mz(z,'image',['class',42,'mode',1,'src',2],[],e,s,gg)
_(h3N,l7N)
_(lSN,h3N)
}
lSN.wxXCkey=1
lSN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/index.wxml'] = [$gwx73_XC_13, './pages/marketing/lucky-coming/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/index.wxml'] = $gwx73_XC_13( './pages/marketing/lucky-coming/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/index.wxss'] = setCssToHead([".",[1],"lucky-coming{overflow:hidden;box-sizing:border-box;min-height:100vh;background:#55016d top/100% no-repeat url(https://img14.360buyimg.com/imagetools/jfs/t1/181337/36/31548/115700/6412c94bFa16b541c/e57cf60f74201493.png)}\n.",[1],"lucky-error{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;-webkit-flex-direction:column;flex-direction:column;height:100vh;background:linear-gradient(136deg,#fff,#f9ebff 100%,#d46fff 0)}\n.",[1],"error-tip{font-size:",[0,36],";font-weight:400;text-align:center;color:#be48ef;margin-top:",[0,-100],"}\n.",[1],"error-image{width:",[0,258],";height:",[0,233],";padding:",[0,25]," 0}\n",],undefined,{path:"./pages/marketing/lucky-coming/index.wxss"});
}$gwx73_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_14 || [];
function gz$gwx73_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lucky-list'])
Z([1,true])
Z([[7],[3,'noError']])
Z([3,'lucky-list-bg'])
Z([3,'https://img30.360buyimg.com/img/jfs/t1/136591/25/31098/24117/6386cbe4E07c42726/a084430833450765.png'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'lucky-list-box'])
Z([3,'lucky-list-top'])
Z([[6],[[7],[3,'item']],[3,'userIcon']])
Z([3,'flex:1;padding:0 15rpx;flex-shrink:0;max-width:440rpx;overflow:hidden'])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([3,'lucky-list-normal'])
Z([a,[[12],[[6],[[7],[3,'tool']],[3,'relativeTime']],[[5],[[6],[[7],[3,'item']],[3,'time']]]]])
Z([3,'selectItem'])
Z([a,[3,'lucky-list-hy '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isUpVote']],[1,'lucky-list-select'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'沾好运'])
Z([[6],[[7],[3,'item']],[3,'showTip']])
Z([3,'lucky-list-top-ps'])
Z([3,'好运来 祝你好运来'])
Z([3,'lucky-list-cnt'])
Z([[6],[[7],[3,'item']],[3,'kingIcon']])
Z(z[22])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([a,[3,'lucky-list-il lucky-list-il'],[[6],[[6],[[7],[3,'item']],[3,'imageList']],[3,'length']]])
Z([3,'imgIdx'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'imageList']])
Z(z[27])
Z([3,'resetImg'])
Z([[7],[3,'img']])
Z(z[16])
Z(z[31])
Z([3,'lucky-error'])
Z([3,'\n            前方拥挤，请稍后再试~\n        '])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_14=true;
var x=['./pages/marketing/lucky-coming/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_14_1()
var t9N=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,2,e,s,gg)){e0N.wxVkey=1
var bAO=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(e0N,bAO)
var oBO=_v()
_(e0N,oBO)
var xCO=function(fEO,oDO,cFO,gg){
var oHO=_n('view')
_rz(z,oHO,'class',7,fEO,oDO,gg)
var cIO=_n('view')
_rz(z,cIO,'class',8,fEO,oDO,gg)
var lKO=_n('image')
_rz(z,lKO,'src',9,fEO,oDO,gg)
_(cIO,lKO)
var aLO=_n('view')
_rz(z,aLO,'style',10,fEO,oDO,gg)
var tMO=_n('text')
var eNO=_oz(z,11,fEO,oDO,gg)
_(tMO,eNO)
_(aLO,tMO)
var bOO=_n('text')
_rz(z,bOO,'class',12,fEO,oDO,gg)
var oPO=_oz(z,13,fEO,oDO,gg)
_(bOO,oPO)
_(aLO,bOO)
_(cIO,aLO)
var xQO=_mz(z,'view',['bindtap',14,'class',1,'data-index',2],[],fEO,oDO,gg)
var oRO=_oz(z,17,fEO,oDO,gg)
_(xQO,oRO)
_(cIO,xQO)
var oJO=_v()
_(cIO,oJO)
if(_oz(z,18,fEO,oDO,gg)){oJO.wxVkey=1
var fSO=_n('view')
_rz(z,fSO,'class',19,fEO,oDO,gg)
var cTO=_oz(z,20,fEO,oDO,gg)
_(fSO,cTO)
_(oJO,fSO)
}
oJO.wxXCkey=1
_(oHO,cIO)
var hUO=_n('view')
_rz(z,hUO,'class',21,fEO,oDO,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,22,fEO,oDO,gg)){oVO.wxVkey=1
var cWO=_n('image')
_rz(z,cWO,'src',23,fEO,oDO,gg)
_(oVO,cWO)
}
var oXO=_oz(z,24,fEO,oDO,gg)
_(hUO,oXO)
oVO.wxXCkey=1
_(oHO,hUO)
var lYO=_n('view')
_rz(z,lYO,'class',25,fEO,oDO,gg)
var aZO=_v()
_(lYO,aZO)
var t1O=function(b3O,e2O,o4O,gg){
var o6O=_mz(z,'image',['bindtap',30,'data-img',1,'data-index',2,'src',3],[],b3O,e2O,gg)
_(o4O,o6O)
return o4O
}
aZO.wxXCkey=2
_2z(z,28,t1O,fEO,oDO,gg,aZO,'img','imgIdx','img')
_(oHO,lYO)
_(cFO,oHO)
return cFO
}
oBO.wxXCkey=2
_2z(z,5,xCO,e,s,gg,oBO,'item','index','index')
}
else{e0N.wxVkey=2
var f7O=_n('view')
_rz(z,f7O,'class',34,e,s,gg)
var c8O=_oz(z,35,e,s,gg)
_(f7O,c8O)
_(e0N,f7O)
}
e0N.wxXCkey=1
_(r,t9N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/pages/list/index.wxml'] = [$gwx73_XC_14, './pages/marketing/lucky-coming/pages/list/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/pages/list/index.wxml'] = $gwx73_XC_14( './pages/marketing/lucky-coming/pages/list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/pages/list/index.wxss'] = setCssToHead([".",[1],"lucky-list{position:relative;height:100vh;background:linear-gradient(138deg,#fff,#ffe3ce)}\n.",[1],"lucky-list-bg{position:absolute;top:0;right:0;width:",[0,364],";height:",[0,268],"}\n.",[1],"lucky-list-box{padding:",[0,20]," ",[0,35]," 0}\n.",[1],"lucky-list-top{position:relative;height:",[0,78],";display:-webkit-flex;display:flex;font-size:",[0,32],";font-family:PingFang SC;font-weight:600;color:#333;-webkit-flex-shrink:0;flex-shrink:0;margin-bottom:",[0,20],"}\n.",[1],"lucky-list-top wx-image{border-radius:50%;width:",[0,78],";height:",[0,78],"}\n.",[1],"lucky-list-top wx-text{display:block}\n.",[1],"lucky-list-top-ps{top:0;left:",[0,78],";position:absolute;padding-left:",[0,10],";width:",[0,234],";font-size:",[0,24],";height:",[0,52],";color:#fff;line-height:",[0,52],";background:rgba(200,36,255,.72) ",[0,210],"/",[0,24]," ",[0,24]," url(https://img14.360buyimg.com/img/jfs/t1/82537/10/23824/810/6386cbe3E2ffb3b58/da7835094eb1a534.png) no-repeat;border-radius:",[0,10],"}\n.",[1],"lucky-list-top-ps wx-image{width:",[0,25],";height:",[0,24],"}\n.",[1],"lucky-list-hy{background:0 0/",[0,58]," ",[0,58]," url(https://img10.360buyimg.com/img/jfs/t1/72329/20/22863/1101/63871229Ecd0ca578/4152ae3ee0d70b68.png) no-repeat;padding-left:",[0,58],";font-size:",[0,24],";width:",[0,75],";line-height:",[0,58],"}\n.",[1],"lucky-list-select{background-image:url(https://img10.360buyimg.com/img/jfs/t1/194373/16/29610/2037/63871229E27410bd9/41c50fb8726f2d57.png)}\n.",[1],"lucky-list-normal{font-weight:400;font-size:",[0,24],"}\n.",[1],"lucky-list-cnt{font-size:",[0,28],";font-family:PingFang SC;font-weight:400;color:#333}\n.",[1],"lucky-list-cnt wx-image{width:",[0,71],";height:",[0,24],"}\n.",[1],"lucky-list-il wx-image{margin-top:",[0,20],";width:",[0,214],";height:",[0,214],";margin-right:",[0,14],"}\n.",[1],"lucky-list-il1 wx-image{width:",[0,334],";height:",[0,334],"}\n.",[1],"lucky-list-il2 wx-image{width:",[0,277],";height:",[0,277],"}\n.",[1],"lucky-error{background:center ",[0,200],"/",[0,310]," auto url(https://img13.360buyimg.com/imagetools/jfs/t1/170648/15/32601/75970/63806061E7490edd3/d2a849dfbc37f1b7.png) no-repeat;font-size:",[0,36],";font-family:PingFang SC;font-weight:400;color:#be48ef;padding-top:",[0,530],";text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/marketing/lucky-coming/pages/list/index.wxss:1:1575)",{path:"./pages/marketing/lucky-coming/pages/list/index.wxss"});
}$gwx73_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_15 || [];
function gz$gwx73_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isDataReady']])
Z([[2,'>'],[[6],[[7],[3,'records']],[3,'length']],[1,0]])
Z([3,'height: calc(100vh - 118rpx);'])
Z([3,'record-list'])
Z([[7],[3,'records']])
Z([3,'*this'])
Z([3,'record-item'])
Z([3,'record-left'])
Z([3,'record-img'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'prizeImg']],[[6],[[7],[3,'IMG']],[[6],[[7],[3,'item']],[3,'prizeType']]]])
Z([3,'record-name-date'])
Z([3,'record-name'])
Z([a,[[6],[[7],[3,'item']],[3,'prizeName']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'endTime']],[[6],[[7],[3,'item']],[3,'validTime']]])
Z([3,'record-date'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'endTime']],[[6],[[7],[3,'item']],[3,'validTime']]],[3,' '],[[6],[[7],[3,'TEXT']],[3,'DATA_EXPIRED']]])
Z([3,'onTapStatus'])
Z([3,'record-status'])
Z([[6],[[7],[3,'item']],[3,'skuId']])
Z([[6],[[7],[3,'item']],[3,'prizeType']])
Z([[6],[[7],[3,'item']],[3,'valid']])
Z([3,'btn-hover'])
Z([a,[3,'\n                            '],[[2,'||'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'valid']],[1,undefined]],[[6],[[7],[3,'TEXT']],[[2,'+'],[1,'REWARD_'],[[6],[[7],[3,'item']],[3,'prizeType']]]]],[[6],[[7],[3,'TEXT']],[3,'REWARD_DEFAULT']]],[3,'\n                        ']])
Z([3,'bottom-tip'])
Z([a,[[6],[[7],[3,'TEXT']],[3,'BOTTOM_TIP']]])
Z([[2,'==='],[[6],[[7],[3,'records']],[3,'length']],[1,0]])
Z([3,'records-error-container'])
Z([3,'records-error'])
Z([3,'empty-image'])
Z(z[9])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/170648/15/32601/75970/63806061E7490edd3/d2a849dfbc37f1b7.png'])
Z([3,'empty-text'])
Z([a,[[7],[3,'errorTip']]])
Z([[2,'==='],[[7],[3,'subCode']],[[7],[3,'subCodeNotLogin']]])
Z([3,'handelLogin'])
Z([3,'error-login'])
Z(z[22])
Z([a,[[6],[[7],[3,'TEXT']],[3,'BUTTON_LOGIN']]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_15=true;
var x=['./pages/marketing/lucky-coming/pages/records/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_15_1()
var o0O=_v()
_(r,o0O)
if(_oz(z,0,e,s,gg)){o0O.wxVkey=1
var cAP=_v()
_(o0O,cAP)
if(_oz(z,1,e,s,gg)){cAP.wxVkey=1
var lCP=_mz(z,'scroll-view',['scrollY',-1,'style',2],[],e,s,gg)
var aDP=_n('view')
_rz(z,aDP,'class',3,e,s,gg)
var tEP=_v()
_(aDP,tEP)
var eFP=function(oHP,bGP,xIP,gg){
var fKP=_n('view')
_rz(z,fKP,'class',6,oHP,bGP,gg)
var cLP=_n('view')
_rz(z,cLP,'class',7,oHP,bGP,gg)
var hMP=_mz(z,'image',['class',8,'mode',1,'src',2],[],oHP,bGP,gg)
_(cLP,hMP)
var oNP=_n('view')
_rz(z,oNP,'class',11,oHP,bGP,gg)
var oPP=_n('view')
_rz(z,oPP,'class',12,oHP,bGP,gg)
var lQP=_oz(z,13,oHP,bGP,gg)
_(oPP,lQP)
_(oNP,oPP)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,14,oHP,bGP,gg)){cOP.wxVkey=1
var aRP=_n('view')
_rz(z,aRP,'class',15,oHP,bGP,gg)
var tSP=_oz(z,16,oHP,bGP,gg)
_(aRP,tSP)
_(cOP,aRP)
}
cOP.wxXCkey=1
_(cLP,oNP)
_(fKP,cLP)
var eTP=_mz(z,'view',['bind:tap',17,'class',1,'data-sku',2,'data-type',3,'data-valid',4,'hoverClass',5],[],oHP,bGP,gg)
var bUP=_oz(z,23,oHP,bGP,gg)
_(eTP,bUP)
_(fKP,eTP)
_(xIP,fKP)
return xIP
}
tEP.wxXCkey=2
_2z(z,4,eFP,e,s,gg,tEP,'item','index','*this')
_(lCP,aDP)
_(cAP,lCP)
var oVP=_n('view')
_rz(z,oVP,'class',24,e,s,gg)
var xWP=_oz(z,25,e,s,gg)
_(oVP,xWP)
_(cAP,oVP)
}
var oBP=_v()
_(o0O,oBP)
if(_oz(z,26,e,s,gg)){oBP.wxVkey=1
var oXP=_n('view')
_rz(z,oXP,'class',27,e,s,gg)
var fYP=_n('view')
_rz(z,fYP,'class',28,e,s,gg)
var h1P=_mz(z,'image',['class',29,'mode',1,'src',2],[],e,s,gg)
_(fYP,h1P)
var o2P=_n('view')
_rz(z,o2P,'class',32,e,s,gg)
var c3P=_oz(z,33,e,s,gg)
_(o2P,c3P)
_(fYP,o2P)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,34,e,s,gg)){cZP.wxVkey=1
var o4P=_mz(z,'view',['bind:tap',35,'class',1,'hoverClass',2],[],e,s,gg)
var l5P=_oz(z,38,e,s,gg)
_(o4P,l5P)
_(cZP,o4P)
}
cZP.wxXCkey=1
_(oXP,fYP)
_(oBP,oXP)
}
cAP.wxXCkey=1
oBP.wxXCkey=1
}
o0O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/pages/records/index.wxml'] = [$gwx73_XC_15, './pages/marketing/lucky-coming/pages/records/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/pages/records/index.wxml'] = $gwx73_XC_15( './pages/marketing/lucky-coming/pages/records/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/lucky-coming/pages/records/index.wxss'] = setCssToHead([".",[1],"record-item{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,20],";padding:",[0,14]," ",[0,20],";background:linear-gradient(156.73deg,#fcf527,#ffb735);border-radius:",[0,9],"}\n.",[1],"record-item,.",[1],"record-left{-webkit-align-items:center;align-items:center}\n.",[1],"record-left{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"record-img{width:",[0,100],";height:",[0,100],";min-width:",[0,100],"}\n.",[1],"record-name-date{margin:auto ",[0,12]," auto ",[0,20],"}\n.",[1],"record-name{font-size:",[0,24],";font-weight:500;color:rgba(0,0,0,.85)}\n.",[1],"record-date{font-size:",[0,22],";color:rgba(0,0,0,.5)}\n.",[1],"record-status{background:linear-gradient(141deg,#ff6c40 .01869468422202797%,#fa2c19);border-radius:",[0,40],";box-shadow:0 ",[0,3]," ",[0,3]," 0 rgba(255,35,8,.81),inset 0 ",[0,-2]," ",[0,4]," 0 hsla(0,0%,100%,.6);font-size:",[0,28],";color:#fff;padding:",[0,8]," ",[0,28],";min-width:",[0,108],"}\n.",[1],"bottom-tip,.",[1],"record-status{text-align:center;font-weight:600}\n.",[1],"bottom-tip{position:absolute;left:0;right:0;bottom:0;padding:",[0,40]," 0;font-size:",[0,26],";color:rgba(0,0,0,.56)}\n.",[1],"records-error-container{width:100%;height:100vh;background:linear-gradient(138.79deg,#fff,#f9e9ff)}\n.",[1],"records-error{position:absolute;top:",[0,350],";left:0;right:0;text-align:center}\n.",[1],"empty-image{width:",[0,258],";height:",[0,233],";padding:",[0,25]," 0}\n.",[1],"empty-text{font-size:",[0,30],";font-weight:600;color:rgba(0,0,0,.69)}\n.",[1],"error-login{width:",[0,440],";font-size:",[0,36],";font-weight:600;padding:",[0,17]," 0;margin-top:",[0,20],";display:inline-block;color:#fff;background:linear-gradient(141deg,#ffbe40,#fa2c19);border-radius:",[0,45],";box-shadow:0 ",[0,3]," ",[0,13]," 0 rgba(250,44,25,.32),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"btn-hover{opacity:.6}\n",],undefined,{path:"./pages/marketing/lucky-coming/pages/records/index.wxss"});
}