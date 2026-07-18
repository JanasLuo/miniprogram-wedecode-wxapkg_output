var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-basemodal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-fail/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-join/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-joinfail/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-jointask/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-layer/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-record/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-subscribe/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-success/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-taskresult/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-tip/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-home-pigcoins-v3/index',{"usingComponents":{"com-pgy-noticebar-v3":"../com-pgy-noticebar-v3/index","com-pgy-protocolModal-v3":"../com-pgy-protocolModal-v3/index","com-pgy-protocol-layer":"../com-pgy-protocol-layer/index","com-home-setting-modal-v3":"../com-home-setting-modal-v3/index","com-pgy-square-v3":"../com-pgy-square-v3/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-home-setting-modal-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-cube/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-diamond/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-independent-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-infobannertab-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-noticebar-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-protocol-layer/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-protocolModal-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-square-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-summary-modal-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/pages/index-v3/index',{"usingComponents":{"com-home-pigcoins-v3":"../../com-home-pigcoins-v3/index","com-pgy-independent-v3":"../../com-pgy-independent-v3/index","com-pgy-infobannertab-v3":"../../com-pgy-infobannertab-v3/index","com-pgy-diamond":"../../com-pgy-diamond/index","com-pgy-cube":"../../com-pgy-cube/index","com-divide-card":"../../com-divide-card/index","com-divide-subscribe":"../../com-divide-subscribe/index","com-divide-tip":"../../com-divide-tip/index","com-divide-record":"../../com-divide-record/index","com-divide-join":"../../com-divide-join/index","com-divide-joinfail":"../../com-divide-joinfail/index","com-divide-jointask":"../../com-divide-jointask/index","com-divide-taskresult":"../../com-divide-taskresult/index","com-divide-fail":"../../com-divide-fail/index","com-divide-success":"../../com-divide-success/index","com-pgy-summary-modal-v3":"../../com-pgy-summary-modal-v3/index","com-divide-layer":"../../com-divide-layer/index","mt-daily-earn-coin-browse-task":"../../../lancer-async/components/daily-earn-coin-browse-task/index","com-modal":"../../com-modal/index"},"componentPlaceholder":{"mt-daily-earn-coin-browse-task":"view"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87 || [];
__WXML_GLOBAL__.ops_set.$gwx87=z;
__WXML_GLOBAL__.ops_init.$gwx87=true;
var nv_require=function(){var nnm={"m_./fup-cashback/com-pgy-independent-v3/index.wxml:utils":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./fup-cashback/com-pgy-independent-v3/index.wxml']={};
f_['./fup-cashback/com-pgy-independent-v3/index.wxml']['utils'] =nv_require("m_./fup-cashback/com-pgy-independent-v3/index.wxml:utils");
function np_0(){var nv_module={nv_exports:{}};var nv_sliceStr = (function (nv_str,nv_num){return(nv_str.nv_slice(0,nv_num || nv_num.nv_length))});nv_module.nv_exports.nv_sliceStr = nv_sliceStr;return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx87();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/behavior/version.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-const/index"),a=e.DEFAULT_HOST,r=e.REWARD_TYPE,p=require("../js-utils/index"),t=p.setStorage,s=p.getStorage,i=p.getEnv;module.exports=Behavior({behaviors:[],properties:{},data:{REWARD_TYPE:r,rewardType:"",rewardConfig:{}},methods:{updateRewardType:function(e,p){var n;e?(n=e,t("fup_cashback_rewardType",e)):n=s("fup_cashback_rewardType")||r.BONUS;var d={},o=i(),g=a[o]+"/fup/cashback/index.html";switch(n){case r.BONUS:d.type=n,d.pgyDiamond=12038,d.pgySquare=12254,d.pgyCube=12043,d.pgyNotices=12265,d.pgyTaskList=12251,d.pgyCoin=12803,d.pgyIndependentTask=12044,d.recordUrl=g+"#/bonusList",d.ruleUrl=g+"#/rule",d.cashbackTip="可用立减金(元)：",d.tokenName="立减金",d.pgyLogo="https://p0.meituan.net/ingee/1775542c93a2c7c41736f1b8dad743d3473856.png";break;case r.TUAN_COIN:d.type=n,d.pgyDiamond=12038,d.pgySquare=12254,d.pgyCube=12043,d.pgyNotices=12265,d.pgyTaskList=12968,d.pgyCoin=12969,d.pgyIndependentTask=12970,d.recordUrl=g+(p?"#/record":"#/coinRecord"),d.ruleUrl=g+"#/coinRule",d.cashbackTip="可用美团币：",d.tokenName="美团币",d.pgyLogo="https://p0.meituan.net/ingee/64df18d8a82e38035e55d5ef75fde906398557.png"}this.setData({rewardType:n,rewardConfig:d})}}});
},{isPage:false,isComponent:false,currentFile:'fup-cashback/behavior/version.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/js-const/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p="https://npay.meituan.com",t="https://stable.pay.st.sankuai.com",c="https://24666-ayaiz-sl-stable.pay.test.sankuai.com";module.exports={DEFAULT_HOST:{production:p,prod:p,staging:t,st:t,test:c,qa:c},SDK_AD_HOST:{production:"https://mgm.meituan.com/marketing/unLoginapi/pgy_sdk/ad"},MARKETINGHOST:{production:"https://market-fin.meituan.com"},REBATE_TYPE:{"ride-lock":1,"waimai-member":0,default:0},STYLE_V4:{4:{0:{left:"58rpx",top:"18rpx"},1:{left:"218rpx",top:"30rpx"},2:{left:"378rpx",top:"18rpx"},3:{left:"538rpx",top:"30rpx"}},3:{0:{left:"138rpx",top:"30rpx"},1:{left:"298rpx",top:"18rpx"},2:{left:"458rpx",top:"30rpx"}},2:{0:{left:"218rpx",top:"30rpx"},1:{left:"378rpx",top:"18rpx"}},1:{0:{left:"300rpx",top:"30rpx"}}},STYLE_V3:{4:{0:{left:"calc(15% - 25px)",top:"calc(28% - 3px)"},1:{left:"calc(38% - 25px)",top:"calc(20% - 3px)"},2:{left:"calc(61% - 25px)",top:"calc(28% - 3px)"},3:{left:"calc(84% - 25px)",top:"calc(20% - 3px)"}},3:{0:{left:"calc(25% - 25px)",top:"calc(20% - 3px)"},1:{left:"calc(50% - 25px)",top:"calc(28% - 3px)"},2:{left:"calc(75% - 25px)",top:"calc(20% - 3px)"}},2:{0:{left:"calc(35% - 25px)",top:"calc(20% - 3px)"},1:{left:"calc(65% - 25px)",top:"calc(28% - 3px)"}},1:{0:{left:"calc(50% - 25px)",top:"calc(28% - 3px)"}}},COLLECT_ERROR_CODE:{PROGRESSING:10004,DUPLICATE:10001},REWARD_TYPE:{BONUS:"BONUS",TUAN_COIN:"TUAN_COIN"}};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/js-const/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/js-lx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),r=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),u=require("../js-utils/index"),o=u.getQueryUrlFrom,n=u.lxSDK,a="c_fup_t2jliton",l=function(){function u(){i(this,u)}return t(u,[{key:"init",value:function(){}},{key:"formatCommon",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=o(),t=i.from,u=i.utmSource;return r(r({from:t,utm_source:u,page_version:2,pageinfo:2},e),{},{biz_id:e.biz_id||"-999"})}},{key:"pv",value:function(e,i,t){n.pageView(e,{custom:this.formatCommon(i)},r({category:"fup"},t))}},{key:"mv",value:function(e,i,t){n.moduleView(e,this.formatCommon(i),r({category:"fup",cid:a},t))}},{key:"mc",value:function(i,t,u,o){var l=this.formatCommon(t);o&&n.setTag("fup",e({},u.cid||a,r({bid:i},l))),n.moduleClick(i,l,r({category:"fup",cid:a},u))}}]),u}();module.exports={lx:new l,INDEX_CID:a};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/js-lx/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/js-owl/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/classCallCheck"),o=require("../../@babel/runtime/helpers/createClass"),i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),n=require("../js-utils/index").getEnv,a=new(function(){function a(){var r=this;t(this,a),this.reportPageLoad=function(){if(e)try{e.resetPv(),e.pageSpeed.pageLoad()}catch(e){console.log("page onload error:"+e.stack||e)}},this.reportTTI=function(){if(r.ttiReported)console.log("已上报TTI");else if(e){var t=i.getPerformance(),o=t.now();setTimeout((function(){var r=t.getEntriesByName("route","navigation");if(r&&r.length>0){var i=r[r.length-1];e.pageSpeed.addPoint({position:20,duration:o-i.navigationStart}),setTimeout((function(){e.pageSpeed.report()}),1e3)}}),1e3),r.ttiReported=!0}},this.isDev=-1===["production","prod"].indexOf(n())}return o(a,[{key:"init",value:function(r){if(this.ttiReported=!1,!e){var t=getApp(),o={project:"com.sankuai.fup.cashback.miniapp",devMode:this.isDev,page:{sample:1},resource:{sample:1,delay:0},error:{memory:!1}};e=new t.owl.OWL(Object.assign(o,r))}}},{key:"reportAjaxError",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"请求错误",i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};e&&e.error.pushError({content:JSON.stringify(t),category:"ajaxError",sec_category:o,level:"error",resourceUrl:i.url||"",tags:r({},i)},!0)}},{key:"reportJsError",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"jsError",i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};e&&e.error.pushError({content:JSON.stringify(t),category:"jsError",sec_category:o,level:"error",tags:r({},i)},!0)}},{key:"reportMetric",value:function(r,t,o){e&&e.setMetric(r,t||0,o)}},{key:"reportApi",value:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e&&e.resource.addApi({name:r.name,responseTime:r.responseTime})}}]),a}());module.exports={monitor:a};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/js-owl/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/js-pgyStatManage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),i=require("../js-lx/index"),l=(i.lx,i.INDEX_CID),o=require("../js-utils/index").getPgySdk,u=function(){function i(){e(this,i),this.queue=[]}return t(i,[{key:"init",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",s=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{};o().then((function(o){var h=o.CommonStatManager;e.stat=new h,e.stat.init(t,i,u,s,n,{category:"fup",cid:l}),e.queue.forEach((function(t){e[t.method].apply(e,t.args)}))}))}},{key:"moduleShow",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";this.stat?this.stat.moduleShow(e,t,{bid:i}):this.queue.push({method:"moduleShow",args:arguments})}},{key:"moduleClick",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",l=!(arguments.length>4&&void 0!==arguments[4])||arguments[4];this.stat?this.stat.moduleClick(e,t,l,{bid:i}):this.queue.push({method:"moduleClick",args:arguments})}},{key:"moduleCloseClick",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";this.stat?this.stat.moduleCloseClick(e,t,i):this.queue.push({method:"moduleCloseClick",args:arguments})}}]),i}();module.exports={CommonStatManager:u};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/js-pgyStatManage/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/js-request/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.updateSubscribeStatus=exports.updateMiniTemplate=exports.request=exports.post=exports.joinDivide=exports.getSubscribeStatus=exports.getDivideupOverlayer=exports.getDivideRecord=exports.getDividePopup=exports.getAdSDK=exports.get=exports.freshDivide=exports.finishOcrTask=exports.checkDivideCondition=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../js-const/index"),n=t.DEFAULT_HOST,o=t.MARKETINGHOST,r=require("../js-utils/index"),i=r.getEnv,u=r.loginUserInfo,s=r.getCommonParams,a=r.apiSDK,c=r.getPgySdk,p=r.miniLogin,d=require("../js-owl/index").monitor;function l(e){return e.data&&"fail"===e.data.status&&e.data.error&&[10101,10102,401,101050].includes(e.data.error.code)?(p(null,!0),Promise.reject(e)):Promise.resolve(e.data)}function v(e){return Promise.reject(e.data||e)}var h=exports.request=function(t,o){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"get",s=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{"content-type":"application/json"},c=arguments.length>4?arguments[4]:void 0,p=Date.now(),h={},g=i(),x=u(),b=x.userId,f=x.token;return"get"===r?h.query=o:h.data=o,t=c?"".concat(c[g]||c.production).concat(t):"".concat(n[g]||n.production).concat(t),"dev"!==g||c||(r="get",h.data={},s={"content-type":"application/json"}),a.request(e(e({url:t},h),{},{method:r.toLocaleUpperCase(),header:e(e({},s),{},{UToken:f,Cookie:"userId=".concat(b,";token=").concat(f,";")})})).then((function(e){var n=Date.now()-p;return p=null,d.reportApi({name:t,responseTime:n}),l(e)})).catch((function(e){return v(e)}))},g=(exports.get=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0;return h(e,t,"get",{"content-type":"application/json"},n)},exports.post=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0;return h(e,t,"post",{"content-type":"application/x-www-form-urlencoded; charset=UTF-8"},n)});exports.getAdSDK=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return c().then((function(t){return t.getPgyAdData(e)}))},exports.finishOcrTask=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return h("/campaign/userFinishIdOcr",e,"post",{"content-type":"application/json"},o)},exports.updateSubscribeStatus=function(e){return g("/conch/paybonus/subscribe/wx/change",e)},exports.getSubscribeStatus=function(){return g("/conch/paybonus/subscribe/wx/query",options)},exports.checkDivideCondition=function(){return s().then((function(e){return g("/conch/paybonus/divideup/checkCondition",e)}))},exports.joinDivide=function(){return s().then((function(e){return g("/conch/paybonus/divideup/join",e)}))},exports.getDividePopup=function(t){return s().then((function(n){return g("/conch/paybonus/divideup/popup",e(e({},n),t))}))},exports.getDivideRecord=function(e){return g("/conch/paybonus/divideup/record",e)},exports.freshDivide=function(e){return g("/conch/paybonus/divideup/fresh",e)},exports.getDivideupOverlayer=function(e){return g("/conch/paybonus/divideup/miniOverlay",e)},exports.updateMiniTemplate=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=[],o=[],r={"t_ikrmua6odN7xwt5NnBUiw3QKil7aC0M_BDW-uV6Tk":"jinronglijianjin01","2AjSbb6H5j2u68UbDH19TTwoZyrM3gy3CN8PEYWPqlE":"jinronglijianjin02"};Object.keys(t).forEach((function(e){"accept"===t[e]&&(n.push(e),o.push(r[e]))}));var i=a.request({url:"https://web.meituan.com/wx/msg/subscribe/add",data:{openId:getApp().globalData.openId,bizType:"2003",templateIdList:n,scenesTypeList:o},method:"POST"}),u=g("/conch/paybonus/divideup/miniTemplate",e);return Promise.all([i,u])};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/js-request/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/js-utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.unObserverMV=exports.toastError=exports.toast=exports.setWatcher=exports.setStorage=exports.removeStorage=exports.redirectView=exports.observerMV=exports.observe=exports.miniLogin=exports.lxSDK=exports.loginUserInfo=exports.jumpView=exports.isWaiMai=exports.isPinhaofan=exports.isMeituan=exports.handleUrl=exports.getStorage=exports.getQueryUrlFrom=exports.getQuery=exports.getPgySdk=exports.getFingerInfo=exports.getEnv=exports.getCommonParams=exports.getAppName=exports.findComponentPage=exports.event=exports.converDynamicPageUrl=exports.apiSDK=exports._get=exports.FormatDate=void 0;var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../@babel/runtime/helpers/slicedToArray"),n=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),a=require("../utils/injections"),i=exports.apiSDK=a.apiSDK,c=a.fingerSDK,s=(exports.event=a.event,exports.lxSDK=a.lxSDK,require("../utils/pgy")),p=(exports.getPgySdk=s.getPgySdk,getApp()),u=exports.isMeituan=function(){return"group"===p.globalData.appName},l=exports.isWaiMai=function(){return"waimai_wxapp"===p.globalData.mpContainer},g=exports.isPinhaofan=function(){return"pinhaofan_wxapp"===p.globalData.waimai_ctype},d=exports._get=function(e,t,n){for(var r,o=e,a=t.split(".");r=a.shift();){if(!o[r])return n||void 0;o=o[r]}return o},f=exports.getAppName=function(){return l()?"wechatmini-waimai":g()?"wechatmini-pinhaofan":"wechatmini-group"},x=exports.loginUserInfo=function(){try{return l()||g()?p.mmb.getLoginInfoSync()||{}:u()?p.accountSDK.getAuthInfoSync()||{}:p.globalData}catch(e){return{}}},m=(exports.getQueryUrlFrom=function(){return{from:p.globalData.caskbackPageFrom||d(p,"globalData.appShowOption.query.from","-999"),utmSource:p.globalData.caskbackUtmSource||d(p,"globalData.appShowOption.query.utm_source","-999"),page_version:p.globalData.caskbackPageVersion||d(p,"globalData.appShowOption.query.page_version","-999")}},exports.getEnv=function(){var e;try{if(l()){var t=p.store.getState().dev;e=(void 0===t?{}:t).env}else e=g()?o.getStorageSync("ENV"):i.config.env;return["production","prod","staging","st","test","qa"].indexOf(e)>-1?e:"production"}catch(e){return"production"}},exports.getFingerInfo=function(){return new Promise((function(e){if(l()||g()){var t=global.jsguardInstance&&global.jsguardInstance.finger;t?t.g((function(t){e(t)})):e("")}else c.g((function(t){e(t)}))}))}),v=(exports.getCommonParams=function(){var e=r(n().mark((function e(){var t,r,o,a,i,c,s,u,d,x,v,b,h,w,y,I,k,_;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=p.globalData||{},r=t.userId,o=t.uuid,a=t.cityId,i=t.location,c=t.sysInfo,u=(s=void 0===c?{}:c).version,d=s.model,x=s.platform,v=p.version,b=f(),h="",e.prev=5,e.next=8,m();case 8:h=e.sent,e.next=13;break;case 11:e.prev=11,e.t0=e.catch(5);case 13:return(l()||g())&&(w=p.store.getState(),y=w.wx,d=(I=void 0===y?{}:y).model,u=I.version,x=I.platform,i="".concat(I.latitude||0,"_").concat(I.longitude||0),k=p.mmb&&p.mmb.getLoginInfoSync()||{},o=k.uuid,r=k.userId,_=p.mmb&&p.mmb.getMtInfoSync()||{},a=_.cityid,v=p.globalData.waimai_wxapp),e.abrupt("return",new Promise((function(e){e({nb_app:b,nb_appversion:v,nb_channel:"common",nb_ci:a||1,nb_deviceid:o||"default",nb_fingerprint:h||"",nb_osversion:u||"",nb_platform:x||"",nb_uuid:o||"default",nb_phone_model:d||"",nb_device_model:d||"",nb_version:u,nb_location:i||"0_0",userId:r||0,nb_ua:""})})).catch((function(e){reject(e)})));case 15:case"end":return e.stop()}}),e,null,[[5,11]])})));return function(){return e.apply(this,arguments)}}(),exports.handleUrl=function(e,t,n){var r=e.indexOf("?"),o=e.indexOf("#");return-1===r?-1===o?"".concat(e,"?token=").concat(n,"&userid=").concat(t,"&userId=").concat(t):"".concat(e.slice(0,o),"?token=").concat(n,"&userid=").concat(t,"&userId=").concat(t).concat(e.slice(o)):"".concat(e.slice(0,r+1),"token=").concat(n,"&userid=").concat(t,"&userId=").concat(t,"&").concat(e.slice(r+1))}),b=exports.getQuery=function(e){var t=e.indexOf("?"),n=e.slice(t),r={};n&&n.slice(1).split("&").forEach((function(e){var t=e.split("=");r[t[0]]=decodeURIComponent(t[1])}));return r},h=exports.converDynamicPageUrl=function(e){var n=e;if(e.indexOf("dynamic-page/index")>-1&&(e.indexOf("|mt-wallet-index")>-1||e.indexOf("|my-bibifan"))){var r=(e||"").split("index?"),o=t(r,2),a=(o[0],(o[1]||"").split("&")),i={};a.forEach((function(e){var n=(e||"").split("="),r=t(n,2),o=r[0],a=r[1];i[o]=decodeURIComponent(a)}));var c=i.scene;if(c){var s=c.split("|"),p=t(s,2),u=p[0],g=p[1],d=l(),f={"my-bibifan":{"page-cashback-home":"/fup-cashback".concat(d?"/cashback":"","/pages/index-v3/index"),"page-cashback-home-v3":"/fup-cashback".concat(d?"/cashback":"","/pages/index-v3/index")},"mt-wallet-index":{index:"/fup-wallet".concat(d?"/wallet":"","/pages/index/index"),indexV2:"/fup-wallet".concat(d?"/wallet":"","/pages/index/index")}},x=f[g]?f[g][u]:"";if(x){delete i.scene;var m=[];Object.keys(i).forEach((function(e){var t=i[e];m.push("".concat(e,"=").concat(encodeURIComponent(t)))})),n=x+(m.length>0?"?"+m.join("&"):"")}}}return n},w=(exports.jumpView=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,n=/^http(s)?:\/\/.+/,r=b(e),a=r.jumpType,i=r.appId,c=r.cashJumpType,s=(r.extraData,parseInt(a||c||(n.test(e)?1:t)));switch(s){case 1:var p=x(),u=p.userId,d=p.token,f=v(e,u,d);console.log(f),l()?o.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&wxapp_force_login=1&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(f))}):g()?o.navigateTo({url:"/pages/web-view/web-view?needLogin=1&webviewUrl=".concat(encodeURIComponent(f))}):o.navigateTo({url:"/index/pages/h5/h5?f_token=1&f_userId=1&weburl="+encodeURIComponent(f)});break;case 2:var m=h(e);o.navigateTo({url:m});break;case 3:o.navigateToMiniProgram({appId:i,path:e});break;case 4:o.openEmbeddedMiniProgram?o.openEmbeddedMiniProgram({appId:i,path:e}):o.navigateToMiniProgram({appId:i,path:e});break;default:o.navigateTo({url:e})}},exports.redirectView=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,n=/^http(s)?:\/\/.+/,r=b(e),a=r.jumpType,i=(r.appId,r.cashJumpType),c=(r.extraData,parseInt(a||i||(n.test(e)?1:t)));switch(c){case 1:var s=x(),p=s.userId,u=s.token,d=v(e,p,u);l()?o.redirectTo({url:"/pages/web-view/web-view?type=DIRECT&wxapp_force_login=1&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(d))}):g()?o.redirectTo({url:"/pages/web-view/web-view?needLogin=1&webviewUrl=".concat(encodeURIComponent(d))}):o.redirectTo({url:"/index/pages/h5/h5?f_token=1&f_userId=1&weburl="+encodeURIComponent(d)});break;default:o.redirectTo({url:e})}},exports.observe=function t(n,r,o,a,i){var c=n[r];null!==c&&"object"===e(c)&&a&&Object.keys(c).forEach((function(e){t(c,e,o,a,i)})),Object.defineProperty(n,r,{configurable:!0,enumerable:!0,set:function(e){e!==c&&(o.call(i,e,c),c=e)},get:function(){return c}})}),y=(exports.setWatcher=function(e){var t=e.data,n=e.watch;console.log(t,"watch",n),Object.keys(n).forEach((function(r){var o=n[r].handler||n[r],a=n[r].deep;w(t,r,o,a,e)}))},exports.toast=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2e3;o.showToast({title:e,icon:"none",duration:t})});exports.toastError=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"系统开小差啦，请稍后重试~",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2e3;y(e,t)},exports.setStorage=function(e,t){o.setStorage({key:e,data:t})},exports.getStorage=function(e){try{return o.getStorageSync(e)}catch(e){console.log(e)}},exports.removeStorage=function(e){o.removeStorage({key:e,success:function(e){console.log(e)}})},exports.observerMV=function(e,t,n){var r=e.createIntersectionObserver({thresholds:[.1],observeAll:!0});return r.relativeToViewport().observe(t,(function(e){e.intersectionRatio>.1?(n(e),console.log("曝光页面====",t)):(r.disconnect(),console.log("离开页面====",t))})),r},exports.unObserverMV=function(e){e&&e.disconnect()},exports.miniLogin=function(){var e=r(n().mark((function e(t,r){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!l()&&!g()){e.next=10;break}if(!r){e.next=6;break}return e.next=4,p.mmb.login();case 4:e.next=8;break;case 6:return e.next=8,p.mmb.silentLogin();case 8:e.next=12;break;case 10:return e.next=12,p.login();case 12:t&&t();case 13:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}(),exports.FormatDate=function(e,t){var n={"M+":e.getMonth()+1,"d+":e.getDate(),"h+":e.getHours(),"m+":e.getMinutes(),"s+":e.getSeconds()};for(var r in/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(e.getFullYear()+"").substr(4-RegExp.$1.length))),n)if(new RegExp("("+r+")").test(t)){var o=n[r];t=t.replace(RegExp.$1,1==RegExp.$1.length?o:("00"+o).substr((""+o).length))}return t},exports.findComponentPage=function e(t){if(t&&t.route)return t;if(!t||!t.selectOwnerComponent)return{route:""};try{return e(t.selectOwnerComponent())}catch(e){return{route:""}}};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/js-utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/utils/injections.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=require("../../dynamic/config").default.injections;
},{isPage:false,isComponent:false,currentFile:'fup-cashback/utils/injections.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-cashback/utils/pgy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=require("./injections").wx;module.exports={getPgySdk:function(){return new Promise((function(r,i){e?r(e):require("../../fup-wallet/pgy.js",(function(i){i.init({wx:n}),r(e=i)}),(function(e){e.mod;var n=e.errMsg;i(n)}))}))}};
},{isPage:false,isComponent:false,currentFile:'fup-cashback/utils/pgy.js'});$gwx87_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_0 || [];
function gz$gwx87_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_0=true;
var x=['./fup-cashback/com-divide-basemodal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_0_1()
var oB=_n('slot')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-basemodal/index.wxml'] = [$gwx87_XC_0, './fup-cashback/com-divide-basemodal/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-basemodal/index.wxml'] = $gwx87_XC_0( './fup-cashback/com-divide-basemodal/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-basemodal/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-basemodal/index.js";define("fup-cashback/com-divide-basemodal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bgType:{type:String,value:"1"}},data:{},attached:function(){},methods:{onClose:function(){this.triggerEvent("close")},onClickBg:function(){this.triggerEvent("clickbg")}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-basemodal/index.js'});require("fup-cashback/com-divide-basemodal/index.js");$gwx87_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_1 || [];
function gz$gwx87_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([a,[3,'divide-card _se _X _n _te _W _la _ue '],[[2,'?:'],[[7],[3,'subCard']],[1,'divide-card-more'],[1,'']]])
Z([3,'_Ge _He _Ie _X _Je _Ke _c _dd _Le _T'])
Z([3,'_c _R _Ue _na _oa _Vd'])
Z([[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'un-join']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'joined']],[[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'multiplied']]],[[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'un-multiplied']]])
Z([[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'multiplied']])
Z([[6],[[7],[3,'mainCard']],[3,'subText']])
Z([[7],[3,'subCard']])
Z([3,'_qf _rf _sf _He _X _T _tf'])
Z([[2,'==='],[[6],[[7],[3,'subCard']],[3,'status']],[1,'un-divide']])
Z([[2,'>'],[[6],[[7],[3,'subCard']],[3,'multipliedCount']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_1=true;
var x=['./fup-cashback/com-divide-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_1_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',1,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',2,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,6,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',9,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,10,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,11,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(cF,tM)
}
cF.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-card/index.wxml'] = [$gwx87_XC_1, './fup-cashback/com-divide-card/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-card/index.wxml'] = $gwx87_XC_1( './fup-cashback/com-divide-card/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-card/index.js";define("fup-cashback/com-divide-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,n,i=require("../js-lx/index").lx,o=require("../js-request/index").freshDivide,u=require("../js-utils/index"),a=u.jumpView,s=u.toast,r=u.observerMV,c=u.unObserverMV,d=u.event,l=u.findComponentPage;Component({properties:{rewardType:{type:String},info:{type:Object,value:{},observer:function(t){var e,n=(t||{}).cardList,i=void 0===n?[]:n,o=t&&Object.keys(i).length>0,u=i[0]||null,a=i[1]||null;if(this.setData({visible:o,mainCard:u,mainBtnEnable:["un-join","joined"].indexOf((u||{}).status)>-1,subCard:a,awardPoolAmount:this.formatPoolAmount(u?u.awardPoolAmount:""),subAwardPoolAmount:this.formatPoolAmount(a?a.awardPoolAmount:""),subJoinDate:a?(a.joinDate||"").replace(/\//g,"-"):""}),u&&"un-divide"===u.status?e=u:a&&"un-divide"===a.status&&(e=a),e){var s=e,r=s.currentTime,c=s.divideTime;r&&c&&this.handleCountDown(Number(r),Number(c))}o&&this.startAutoRefresh()}},subscribed:{type:Boolean,value:!1}},data:{visible:!1,mainCard:null,subCard:null,mainBtnEnable:!1,awardPoolAmount:"0.00",subAwardPoolAmount:"0.00",subJoinDate:"",subCardCountDown:""},methods:{formatPoolAmount:function(t){return Number(t?String(t).replace(/,/g,""):"0")},formatMvMcStatus:function(){return{"un-join":"0",joined:"1",multiplied:"2","un-multiplied":"2","un-divide":"3"}[(this.data.mainCard||{}).status]||"-999"},handleMV:function(){var e=this;setTimeout((function(){t=r(e,".divide-card",(function(){e.data.visible&&i.mv("b_fup_z4zah68b_mv",{status:e.formatMvMcStatus()},{cid:"c_fup_t2jliton"})}))}),1e3)},handleCountDown:function(t,e){var i=this;this.stopCountDownTimer();var o=e-t,u=function(){i.setData({subCardCountDown:""})};if(o<0)u();else{var a=parseInt(o/1e3/60/60%24),s=parseInt(o/1e3/60%60),r=parseInt(o/1e3%60);if(s>=0&&r>=0){if(this.setData({subCardCountDown:"".concat(a<10?"0".concat(a):a,":").concat(s<10?"0".concat(s):s,":").concat(r<10?"0".concat(r):r)}),0==s&&0==r)return u(),void d.emit("refreshOverview");n=setTimeout((function(){i.handleCountDown(t+1e3,e)}),1e3)}}},onClickRule:function(){i.mc("b_fup_rv2iij8n_mc",{},{cid:"c_fup_t2jliton"}),a("https://cube.meituan.com/cube/block/9689e19fa2a96de7cb92/279629/index.html",1)},onClickRecord:function(){i.mc("b_fup_49cnm7w8_mc",{},{cid:"c_fup_t2jliton"}),this.triggerEvent("record")},onClickTip:function(){this.triggerEvent("tip")},onClickSwitch:function(){var t=this.data.subscribed;i.mc("b_fup_uboh9hfc_mc",{switch_status:t?"close":"open"},{cid:"c_fup_t2jliton"}),t?this.triggerEvent("unsubscribe"):this.triggerEvent("change-subscribe",{type:1,status:1})},onClickButton:function(){switch(i.mc("b_fup_62tmuvkc_mc",{status:this.formatMvMcStatus()},{cid:"c_fup_t2jliton"}),this.data.mainCard.status){case"un-join":this.triggerEvent("join");break;case"joined":this.triggerEvent("multiplied");break;case"multiplied":case"un-multiplied":case"un-divide":default:s("明天记得来，去看看其它任务吧~")}},startAutoRefresh:function(){var t=this;this.stopAutoRefresh(),this.data.visible&&(e=setTimeout((function(){-1!==l(t).route.indexOf("index-v3/index")&&o({rewardType:t.data.rewardType}).then((function(e){"success"===e.status&&t.setData({awardPoolAmount:t.formatPoolAmount(e.data.awardPoolAmount)})})).catch((function(t){console.error(t)})).finally((function(){t.startAutoRefresh()}))}),1e4))},stopAutoRefresh:function(){e&&clearTimeout(e),e=null},stopCountDownTimer:function(){n&&clearTimeout(n),n=null}},lifetimes:{detached:function(){this.stopCountDownTimer(),this.stopAutoRefresh()}},pageLifetimes:{show:function(){this.handleMV(),this.startAutoRefresh()},hide:function(){this.stopAutoRefresh(),c(t)}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-card/index.js'});require("fup-cashback/com-divide-card/index.js");$gwx87_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_2 || [];
function gz$gwx87_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'2'])
Z([3,'onClose'])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_2=true;
var x=['./fup-cashback/com-divide-fail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_2_1()
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
var oR=_mz(z,'com-divide-basemodal',['bgType',1,'bind:clickbg',1,'bind:close',2],[],e,s,gg)
_(xQ,oR)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-fail/index.wxml'] = [$gwx87_XC_2, './fup-cashback/com-divide-fail/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-fail/index.wxml'] = $gwx87_XC_2( './fup-cashback/com-divide-fail/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-fail/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-fail/index.js";define("fup-cashback/com-divide-fail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-lx/index").lx;require("../js-utils/index").toastError;Component({properties:{visible:{type:Boolean,value:!1},info:{type:Object,value:{}},status:{type:String,default:""}},data:{btnName:"知道了",failTip:"美团币奖池瓜分失败；",desc:"",canJoin:!1},observers:{visible:function(e){e&&this.handleMV()},"visible, info, status":function(e,t,i){if(e&&t){var n="知道了",a=(t.playCycle||"").replace(/\//g,"-")+"美团币奖池瓜分失败；"+({1:"退回的美团币，可在笔笔返右上⻆“奖励明细”中查看",101:"其余场次瓜分结果，可点击活动卡片中的“瓜分记录”进行查看"}[t.failCode]||""),o="un-join"===i;o&&(n={1:"继续挑战",101:"参加下一场"}[t.failCode]),this.setData({canJoin:o,btnName:n,failTip:a,desc:(t.desc||"").replace(/\//g,"-")})}}},methods:{handleMV:function(){var t=this.data,i=t.visible,n=t.btnName;i&&e.mv("b_fup_wkbayve9_mv",{button_name:n,popup_type:"fail"},{cid:"c_fup_t2jliton"})},onConfirm:function(){e.mc("b_fup_wkbayve9_mc",{button_name:this.data.btnName,popup_type:"fail"},{cid:"c_fup_t2jliton"}),this.triggerEvent(this.data.canJoin?"join":"close")},onClose:function(){this.triggerEvent("close")}},pageLifetimes:{show:function(){this.handleMV()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-fail/index.js'});require("fup-cashback/com-divide-fail/index.js");$gwx87_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_3 || [];
function gz$gwx87_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'onClose'])
Z(z[1])
Z([[7],[3,'showAd']])
Z([[2,'!'],[[7],[3,'subscribed']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_3=true;
var x=['./fup-cashback/com-divide-join/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_3_1()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'com-divide-basemodal',['bind:clickbg',1,'bind:close',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,3,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(cT,hU)
}
cT.wxXCkey=1
cT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-join/index.wxml'] = [$gwx87_XC_3, './fup-cashback/com-divide-join/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-join/index.wxml'] = $gwx87_XC_3( './fup-cashback/com-divide-join/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-join/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-join/index.js";define("fup-cashback/com-divide-join/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-request/index"),i=e.updateSubscribeStatus,a=(e.joinDivide,require("../js-lx/index").lx);Component({properties:{visible:{type:Boolean,value:!1,observer:function(t){t&&this.handleMV()}},subscribed:{type:Boolean,value:!1},spaceId:{type:String,value:""},basicInfo:{type:Object,value:{},observer:function(t){t&&this.setData({defaultTip:"报名人次 >".concat(t.baseThreshold||"","可瓜分，未达人数美团币自动退回")})}},ad:{type:Object,value:{},observer:function(t){var e=(t||{}).materials;e&&this.setData({showAd:!!e,btnName:e.buttonText||"",middleImg:e.middlePng||"",tip:e.context||""})}}},data:{curSubscribe:!0,showAd:!1,btnName:"我要报名",middleImg:"https://p0.meituan.net/travelcube/155b83d385057b0ad193c97129a67866283705.png",tip:"",defaultTip:"报名结束时若人数未达标，美团币自动退回"},attached:function(){},methods:{handleMV:function(){this.data.visible&&a.mv("b_fup_49c5o8uv_mv",t(t({},this.formartMvMcData()),{},{jw_event_type:"show"}),{cid:"c_fup_t2jliton"})},formartMvMcData:function(){var t=this.data,e=t.subscribed,i=t.ad,a=t.spaceId,s="jingwan",n="-999",r="-999";try{var c=JSON.parse(i?i.trackingInfo.POSITION:"{}");s=c.campaign_platform||"-999",n=c.utm_source||"-999",r=c.campaign_id||"-999"}catch(t){}return{biz_id:i&&i.materials?i.materials.bizId:"-999",ad_id:i?i.id:"-999",fin_biz:"fup",pos_id:a||"-999",popup_type:e?0:1,campaign_id:r,campaign_platform:s,utm_source:n}},onCheckChange:function(){this.setData({curSubscribe:!this.data.curSubscribe})},onConfirm:function(){a.mc("b_fup_49c5o8uv_mc",t(t({},this.formartMvMcData()),{},{button_status:this.data.curSubscribe,jw_event_type:"click"}),{cid:"c_fup_t2jliton"});var e=this.data.curSubscribe;!this.subscribed&&e&&i({type:1,status:1}),this.triggerEvent("join")},onClose:function(){this.triggerEvent("close")}},pageLifetimes:{show:function(){this.handleMV()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-join/index.js'});require("fup-cashback/com-divide-join/index.js");$gwx87_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_4 || [];
function gz$gwx87_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'onClose'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_4=true;
var x=['./fup-cashback/com-divide-joinfail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_4_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'com-divide-basemodal',['bind:clickbg',1,'bind:close',1],[],e,s,gg)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-joinfail/index.wxml'] = [$gwx87_XC_4, './fup-cashback/com-divide-joinfail/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-joinfail/index.wxml'] = $gwx87_XC_4( './fup-cashback/com-divide-joinfail/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-joinfail/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-joinfail/index.js";define("fup-cashback/com-divide-joinfail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{visible:{type:Boolean,default:!1}},data:{},attached:function(){},methods:{onConfirm:function(){},onClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-joinfail/index.js'});require("fup-cashback/com-divide-joinfail/index.js");$gwx87_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_5 || [];
function gz$gwx87_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'visible']],[[2,'==='],[[7],[3,'type']],[1,1]]],[[2,'>'],[[6],[[7],[3,'showAds']],[3,'length']],[1,1]]])
Z([3,'2'])
Z([3,'onClose'])
Z(z[2])
Z([[2,'&&'],[[7],[3,'visible']],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,0]],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,1]],[[2,'==='],[[6],[[7],[3,'showAds']],[3,'length']],[1,1]]]]])
Z([a,[3,'_xa _T _ga _bh _rj _sj _kd _c _dd _R _X divtask-box-'],[[7],[3,'type']]])
Z([[2,'==='],[[7],[3,'type']],[1,0]])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_5=true;
var x=['./fup-cashback/com-divide-jointask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_5_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var o4=_mz(z,'com-divide-basemodal',['bgType',1,'bind:clickbg',1,'bind:close',2],[],e,s,gg)
_(e2,o4)
}
var b3=_v()
_(r,b3)
if(_oz(z,4,e,s,gg)){b3.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',5,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,6,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,7,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(x5,c8)
if(_oz(z,8,e,s,gg)){c8.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(b3,x5)
}
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-jointask/index.wxml'] = [$gwx87_XC_5, './fup-cashback/com-divide-jointask/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-jointask/index.wxml'] = $gwx87_XC_5( './fup-cashback/com-divide-jointask/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-jointask/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-jointask/index.js";define("fup-cashback/com-divide-jointask/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-const/index").SDK_AD_HOST,i=require("../js-lx/index").lx,a=require("../js-request/index").request,s=require("../js-utils/index"),n=s.toastError,r=s.loginUserInfo,o=s.jumpView,u=s.getQueryUrlFrom,c=s.setStorage,d=s.event;Component({properties:{visible:{type:Boolean,value:!1,observer:function(t){t&&this.handleMV()}},type:{type:Number},spaceId:{type:String,value:""},ads:{type:Object,value:[],observer:function(e){var i,a,s=[],n=e.length>1?(i=e,a={},i.reduce((function(t,e){return a[null==e?void 0:e.posIndex]||(a[null==e?void 0:e.posIndex]=!0,t.push(e)),t}),[])).sort((function(t,e){var i=t.posIndex,a=e.posIndex;return i<a?-1:i>a?1:0})).slice(0,2):e;n&&n.forEach((function(e){try{var i=JSON.parse(e.materials.generalParametersMissionListData),a=JSON.parse(i[0].subMissions[0].rewardPackages[0].rewardItems[0].rewardConfigInfo),n=JSON.parse(a.extInfo||"{}"),r=Number(n.notifyNumber)>0?Number(n.notifyNumber)+1:1;s.push(t(t({id:e.id},e.materials),{},{notifyNumber:r}))}catch(t){console.error(t)}}));var r=s[0]||{};this.setData({showAds:s,showAd:s[0],bottomText:r.bottomText||"注:仅能选择1个任务，完成任务后明日00:00-15:59回访，瓜分到的美团币将为你翻倍",popText:r.popText,finishText:r.finishText})}},basicInfo:{type:Object,value:{},observer:function(t){this.setData({defaultPopText:"报名成功 明日".concat(t.visitDuration,"回访得瓜分资格")})}},isFinish:{type:Boolean,value:!1}},data:{showAds:[],showAd:{},defaultPopText:"",popText:"",bottomText:""},methods:{onConfirm:function(e){var a=this.data,s=a.ads,n=a.showAds,u=a.showAd,p=a.type,m=a.spaceId,l=e.currentTarget.dataset.taskid,f=s.find((function(t){return t.id===l})),_=n.find((function(t){return t.id===l})).notifyNumber,h=r().userId;if(c("fup-divide-task",{type:p,taskId:l,campaignId:f.more.campaignId,notifyNumber:_}),0===p&&i.mc("b_fup_6i7deo8w_mc",t(t({},this.formatPgyLxData(f)),{},{jw_event_type:"click",button_name:u.buttonText}),{cid:"c_fup_t2jliton"}),1===p&&i.mc("b_fup_2j42dnxc_mc",t(t({},this.formatPgyLxData(f)),{},{popup_type:s&&s.length>1?"2":"1",jw_event_type:"click"}),{cid:"c_fup_t2jliton"}),d.emit("userTaskClick",{userId:h,jumpTimestamp:Date.parse(new Date),campaignId:f.more.campaignId,posId:m,utm_source:f.more.utmSource,missionType:f.materials.missionType,url:f.materials.url}),f.materials.url){var v=f;if(v.materials&&v.materials.generalParametersMissionListData){var x=JSON.parse(v.materials.generalParametersMissionListData)[0];if(x&&2===x.joinType&&1===x.userMissionStatus){var b=x.missionId;return void this.accpectMission(b,v.materials.url)}}o(f.materials.url)}},accpectMission:function(t,i){var s=u().from;a("/mission/acceptMission",{missionId:t,utmSource:s},"post",{"content-type":"application/json"},e).then((function(t){[0,200].includes(t.code)&&[1,2].includes(t.data.status)?o(i):n()})).catch((function(){n()}))},formatPgyLxData:function(t){var e=this.data.spaceId,i=t.id||"-999",a=JSON.parse(t.trackingInfo.POSITION||"{}"),s=a.adx_index||"-999",n=a.adxst_group||"-999",r=a.adxst_type||"-999",o=a.adxst_unit||"-999",u=t.materials.bizId||"-999",c=a.campaign_platform||"jingwan";return{biz_id:u,utm_source:a.utm_source||"",ad_id:i,fin_biz:"fup",pos_id:e||"-999",campaign_id:a.campaign_id||"-999",campaign_platform:c,adx_index:s,adxst_type:r,adxst_group:n,adxst_unit:o}},onClickAbandon:function(){i.mc("b_fup_2nhvdkri_mc",t(t({},this.formatPgyLxData(this.data.ads[0])),{},{button_name:"放弃",jw_event_type:"click"}),{cid:"c_fup_t2jliton"}),this.triggerEvent("close")},onClose:function(){this.triggerEvent("close")},handleMV:function(){var e=this,a=this.data,s=a.visible,n=a.type,r=a.ads;s&&(0===n&&i.mv("b_fup_6i7deo8w_mv",t(t({},this.formatPgyLxData(r[0])),{},{jw_event_type:"show"}),{cid:"c_fup_t2jliton"}),1===n&&r.forEach((function(a){i.mv("b_fup_5xjq09v3_mv",t(t({},e.formatPgyLxData(a)),{},{popup_type:r&&r.length>1?"2":"1",jw_event_type:"show"}),{cid:"c_fup_t2jliton"})})))}},pageLifetimes:{show:function(){this.handleMV()},hide:function(){}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-jointask/index.js'});require("fup-cashback/com-divide-jointask/index.js");$gwx87_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_6 || [];
function gz$gwx87_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'false'])
Z([3,'_k _l _dg _cg _j _X'])
Z([3,'_b _tl _c _dd _X'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_6=true;
var x=['./fup-cashback/com-divide-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_6_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oBB=_mz(z,'scroll-view',['scrollY',-1,'class',3,'showScrollbar',1],[],e,s,gg)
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
;g="$gwx87_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-layer/index.wxml'] = [$gwx87_XC_6, './fup-cashback/com-divide-layer/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-layer/index.wxml'] = $gwx87_XC_6( './fup-cashback/com-divide-layer/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-layer/index.js";define("fup-cashback/com-divide-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../js-owl/index"),e=require("../js-request/index"),n=require("../js-utils/index"),o=require("../js-lx/index"),a=["errMsg"],r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1});Component({properties:{channel:{type:String},from:{type:String},utmSource:{type:String},cid:{type:String},origin:{type:Object}},data:{visible:!1,subscribe:!0,animation:null,bgAnimation:null,info:{awardAmount:"0.00",awardRuleContent:"",signinText:"",signinStatus:""}},attached:function(){r.loadFontFace({family:"MEITUANDIGITALTYPE-MEDIUM",source:"https://s3plus.meituan.net/v1/mss_e2691345b7624dda8ad025074373a9b3/fup-share/fonts/MeituanDigitalType-Medium.ttf"}),this.loadData()},pageLifetimes:{show:function(){this.data.visible&&this.reportMv()}},methods:{loadData:function(){var t=this;(0,n.miniLogin)((function(){(0,e.getDivideupOverlayer)({versionType:"new"}).then((function(e){"success"===e.status&&e.data?(t.setData({info:e.data,visible:!0},(function(){t.reportMv()})),setTimeout((function(){var i=r.createAnimation({duration:300,timingFunction:"ease-in-out"});i.bottom("0rpx").step();var e=r.createAnimation({duration:300,timingFunction:"ease-in-out"});e.opacity(1).step(),t.setData({animation:i.export(),bgAnimation:e.export()})})),t.triggerEvent("open")):i.monitor.reportAjaxError(e,"瓜分浮层信息获取异常")})).catch((function(t){i.monitor.reportAjaxError(t,"瓜分浮层信息获取异常")}))}))},reportMv:function(){var t=this.data,i=t.from,e=void 0===i?"-999":i,n=t.utmSource,a=void 0===n?"-999":n,r=t.cid,s=t.info;o.lx.mv("b_fup_wepltrxx_mv",{biz_id:"-999",from:e,utm_source:a},{cid:r}),o.lx.mv("b_fup_kxyg9pnu_mv",{biz_id:"-999",from:e,utm_source:a,button_name:s.signinText},{cid:r})},reportMc:function(){var t=this.data,i=t.from,e=void 0===i?"-999":i,n=t.utmSource,a=void 0===n?"-999":n,r=t.cid,s=t.info;o.lx.mc("b_fup_kxyg9pnu_mc",{biz_id:"-999",from:e,utm_source:a,button_name:s.signinText},{cid:r},!0)},onClose:function(){this.closeLayer()},closeLayer:function(){var t=this,i=this.data.origin,e=r.createAnimation({duration:300,timingFunction:"ease-in-out"}),n=r.createAnimation({duration:300,timingFunction:"ease-in-out"});if(n.opacity(0).step(),i){var o=r.getSystemInfoSync().screenWidth/375;e.scale(.1).left(i.x+i.w/2-375*o/2).top(i.y+i.h/3-545*o/2).step()}else e.bottom("-1090rpx").step();this.setData({animation:e.export(),bgAnimation:n.export()}),setTimeout((function(){t.setData({visible:!1}),t.triggerEvent("close")}),300)},onClickSubscribe:function(){this.setData({subscribe:!this.data.subscribe})},onClickDetail:function(){var o=this,s=this.data,u=s.subscribe,c=s.info,p=s.channel;this.reportMc();var m=function(){r.navigateTo({url:"/fup-cashback/pages/index-v3/index?from=".concat(p,"&anchor=divide_bonus&divideStatus=").concat(c.signinStatus,"&divideJoin=").concat(c.autoJoin?1:0)}),o.closeLayer()};u?r.requestSubscribeMessage({tmplIds:["t_ikrmua6odN7xwt5NnBUiw3QKil7aC0M_BDW-uV6Tk","2AjSbb6H5j2u68UbDH19TTwoZyrM3gy3CN8PEYWPqlE"],success:function(o){console.log(o);var r=o.errMsg,s=t(o,a);r.indexOf("ok")>-1&&(0,e.updateMiniTemplate)({nb_app:(0,n.getAppName)(),templates:JSON.stringify(s)},s).then((function(){})).catch((function(t){i.monitor.reportAjaxError(t,"订阅消息接口异常")})),m()},fail:function(){m()}}):m()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-layer/index.js'});require("fup-cashback/com-divide-layer/index.js");$gwx87_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_7 || [];
function gz$gwx87_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'hideTip'])
Z([3,'_Uh _T _Vh _n _Wh _kd _c _dd _R _mh _X'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'_ai _bi _ci _di _X _T _la'])
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z(z[1])
Z([3,'_c _dd _bi _ni _X _yg'])
Z([[7],[3,'list']])
Z([3,'playCycle'])
Z([3,'_ri'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'divideUpStatus']],[1,'todo']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'divideUpStatus']],[1,'success']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'multipliedCount']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'divideUpStatus']],[1,'fail']])
Z([[2,'==='],[[7],[3,'tipIndex']],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'status']],[1,'un-join']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_7=true;
var x=['./fup-cashback/com-divide-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_7_1()
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,3,e,s,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',4,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,5,e,s,gg)){oHB.wxVkey=1
}
else{oHB.wxVkey=2
var oJB=_mz(z,'view',['bindtouchmove',6,'class',1],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_n('view')
_rz(z,lQB,'class',10,oNB,hMB,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,11,oNB,hMB,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,12,oNB,hMB,gg)){tSB.wxVkey=1
var bUB=_v()
_(tSB,bUB)
if(_oz(z,13,oNB,hMB,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
}
var eTB=_v()
_(lQB,eTB)
if(_oz(z,14,oNB,hMB,gg)){eTB.wxVkey=1
var oVB=_v()
_(eTB,oVB)
if(_oz(z,15,oNB,hMB,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
_(cOB,lQB)
return cOB
}
fKB.wxXCkey=2
_2z(z,8,cLB,e,s,gg,fKB,'item','index','playCycle')
_(oHB,oJB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,16,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(eFB,bGB)
}
eFB.wxXCkey=1
_(aDB,tEB)
}
aDB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-record/index.wxml'] = [$gwx87_XC_7, './fup-cashback/com-divide-record/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-record/index.wxml'] = $gwx87_XC_7( './fup-cashback/com-divide-record/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-record/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-record/index.js";define("fup-cashback/com-divide-record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-utils/index").toastError,i=require("../js-request/index").getDivideRecord,e=require("../js-lx/index").lx;Component({properties:{visible:{type:Boolean,value:!1,observer:function(t){t&&this.loadData()}},status:{type:String,value:""}},data:{loading:!1,tipIndex:-1,list:[]},attached:function(){},methods:{loadData:function(){var e=this;this.setData({loading:!0}),i().then((function(t){"success"===t.status?e.setData({list:t.data.recordList||[],loading:!1}):e.setData({loading:!1})})).catch((function(){t(),e.setData({loading:!1})})).finally((function(){e.setData({loading:!1})}))},onClickTip:function(t){e.mc("b_fup_ewl0g3z6_mc",{},{cid:"c_fup_t2jliton"});var i=Number(t.currentTarget.dataset.index);i!==this.data.tipIndex?this.setData({tipIndex:i}):this.hideTip()},hideTip:function(){this.setData({tipIndex:-1})},onJoinTask:function(){e.mc("b_fup_tyj84m0v_mc",{button_name:"我要瓜分美团币"},{cid:"c_fup_t2jliton"}),this.triggerEvent("join")},onClose:function(){this.hideTip(),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-record/index.js'});require("fup-cashback/com-divide-record/index.js");$gwx87_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_8 || [];
function gz$gwx87_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_8=true;
var x=['./fup-cashback/com-divide-subscribe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_8_1()
var oXB=_v()
_(r,oXB)
if(_oz(z,0,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-subscribe/index.wxml'] = [$gwx87_XC_8, './fup-cashback/com-divide-subscribe/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-subscribe/index.wxml'] = $gwx87_XC_8( './fup-cashback/com-divide-subscribe/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-subscribe/index.js";define("fup-cashback/com-divide-subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../js-request/index").updateSubscribeStatus,require("../js-utils/index").toastError;Component({properties:{visible:{type:Boolean,value:!1},visitDuration:{type:String,value:""}},methods:{onConfirm:function(){this.triggerEvent("change-subscribe",{type:1,status:0})},onClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-subscribe/index.js'});require("fup-cashback/com-divide-subscribe/index.js");$gwx87_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_9 || [];
function gz$gwx87_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_9=true;
var x=['./fup-cashback/com-divide-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_9_1()
var cZB=_v()
_(r,cZB)
if(_oz(z,0,e,s,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-success/index.wxml'] = [$gwx87_XC_9, './fup-cashback/com-divide-success/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-success/index.wxml'] = $gwx87_XC_9( './fup-cashback/com-divide-success/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-success/index.js";define("fup-cashback/com-divide-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-lx/index").lx;Component({properties:{visible:{type:Boolean,value:!1},info:{type:Object,value:{}},status:{type:String,default:""}},data:{btnName:"知道了",tip:"奖励已自动发放至美团币账户，可在笔笔返右上⻆“奖励明细”中查看，其余场次瓜分结果，可点击活动卡片中的瓜分记录”进行查看",desc:"",canJoin:!1},observers:{visible:function(t){t&&this.handleMV()},"visible, info, status":function(t,e,n){if(t&&e){var i="知道了",s="un-join"===n;s&&(i="参加下一场"),this.setData({canJoin:s,btnName:i,desc:(e.desc||"").replace(/\//g,"-")})}}},methods:{handleMV:function(){var e=this.data,n=e.visible,i=e.btnName;n&&t.mv("b_fup_wkbayve9_mv",{button_name:i,popup_type:"success"},{cid:"c_fup_t2jliton"})},onConfirm:function(){t.mc("b_fup_wkbayve9_mc",{button_name:this.data.btnName,popup_type:"success"},{cid:"c_fup_t2jliton"}),this.triggerEvent(this.data.canJoin?"join":"close")},onClose:function(){this.triggerEvent("close")}},pageLifetimes:{show:function(){this.handleMV()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-success/index.js'});require("fup-cashback/com-divide-success/index.js");$gwx87_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_10 || [];
function gz$gwx87_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_10=true;
var x=['./fup-cashback/com-divide-taskresult/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_10_1()
var o2B=_v()
_(r,o2B)
if(_oz(z,0,e,s,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-taskresult/index.wxml'] = [$gwx87_XC_10, './fup-cashback/com-divide-taskresult/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-taskresult/index.wxml'] = $gwx87_XC_10( './fup-cashback/com-divide-taskresult/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-taskresult/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-taskresult/index.js";define("fup-cashback/com-divide-taskresult/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../js-lx/index").lx;Component({properties:{visible:{type:Boolean,value:!1,observer:function(e){e&&this.handleMV()}},mulnum:{type:Number,value:0},basicInfo:{type:Object,value:{}}},data:{},attached:function(){},methods:{handleMV:function(){this.data.visible&&e.mv("b_fup_o0nw6y2o_mv",{},{cid:"c_fup_t2jliton"})},onClose:function(){this.triggerEvent("close")}},pageLifetimes:{show:function(){this.handleMV()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-taskresult/index.js'});require("fup-cashback/com-divide-taskresult/index.js");$gwx87_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_11 || [];
function gz$gwx87_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_11=true;
var x=['./fup-cashback/com-divide-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_11_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
}
o4B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-tip/index.wxml'] = [$gwx87_XC_11, './fup-cashback/com-divide-tip/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-tip/index.wxml'] = $gwx87_XC_11( './fup-cashback/com-divide-tip/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-tip/index.js";define("fup-cashback/com-divide-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../js-utils/index").toastError;Component({properties:{visible:{type:Boolean,value:!1},basicInfo:{type:Object,value:{}}},data:{lessunit:"<"},attached:function(){},methods:{onClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-tip/index.js'});require("fup-cashback/com-divide-tip/index.js");$gwx87_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_12 || [];
function gz$gwx87_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_T _Sc _b'])
Z([3,'_Tc _T'])
Z([3,'onclickPig'])
Z([3,'_Uc _Vc _s _I _Wc'])
Z([3,'https://p1.meituan.net/travelcube/62bf2222a7d29fdcad2805a9ead6eb43258243.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'isTuanCoin']]]])
Z([[7],[3,'isTuanCoin']])
Z([a,[3,'_Ea _W _n _Ca _U '],[[2,'?:'],[[7],[3,'showNotice']],[1,'cashback-no-margin'],[1,'']]])
Z([3,'_bd _n _cd _c _dd _T _X'])
Z([3,'clickOldBonusList'])
Z([3,'_od _pd _pb _c _Q _R'])
Z([[2,'!'],[[7],[3,'isNewVersion']]])
Z([3,'_sd _td _ud'])
Z([3,'https://p0.meituan.net/travelcube/daf15745434e194102eba841ea3ef5f51506.png'])
Z([3,'_c _Q _md'])
Z([3,'clickNewBonusList'])
Z([3,'_c _Q _R'])
Z([[7],[3,'isNewVersion']])
Z([3,'_wd _xd _yd'])
Z([3,'https://p0.meituan.net/travelcube/44378192880e906ae992d63a837e44d7746.png'])
Z(z[17])
Z([3,'clickCouponList'])
Z([3,'_c _Q _R _vd'])
Z(z[18])
Z(z[19])
Z([3,'openPageHandler'])
Z([3,'_c _Q _R _zd _Ad _Bd'])
Z([3,'rule'])
Z(z[18])
Z(z[19])
Z([[7],[3,'showBonusList']])
Z([3,'cashback-home-content-coins'])
Z(z[17])
Z([[7],[3,'bonusList']])
Z([a,[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'id']]],[3,'-'],[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'cycleId']]],[3,'-'],[[7],[3,'index']]])
Z([[7],[3,'item']])
Z([[7],[3,'coinMoveupAni']])
Z([3,'collectCoins'])
Z([a,[3,'coin-item _Qd _Rd _ab _Sd _Td _s _X _ia _Pd _c _dd _R _S '],[[2,'?:'],[[2,'&&'],[[7],[3,'turnCoin']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]],[1,'masked-bubble'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isHidden']],[1,'hidden-coin'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curHideBubble']]],[1,'dispear-coin'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curAddBubble']]],[1,'add-coin'],[1,'']]])
Z(z[34][5])
Z(z[35])
Z([a,[3,'left: '],[[6],[[6],[[6],[[7],[3,'styleMap']],[[6],[[7],[3,'bonusList']],[3,'length']]],[[7],[3,'index']]],[3,'left']],[3,'; top: '],[[6],[[6],[[6],[[7],[3,'styleMap']],[[6],[[7],[3,'bonusList']],[3,'length']]],[[7],[3,'index']]],[3,'top']],[3,';']])
Z(z[34][5])
Z(z[35])
Z([[2,'&&'],[[7],[3,'turnCoin']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'coupons']]]])
Z([[2,'==='],[[7],[3,'curMemberBubble']],[[7],[3,'index']]])
Z(z[33])
Z([a,z[34][1],z[34][2],z[34][3],z[34][2],z[34][5]])
Z(z[35])
Z(z[36])
Z(z[37])
Z([a,[3,'coin-item _Od _Eb _s _X _ia _Pd _ab _c _dd _R _S '],[[2,'?:'],[[2,'&&'],[[7],[3,'item']],[[2,'==='],[[6],[[7],[3,'item']],[3,'title']],[1,'赚更多']]],[1,'coin-item-red'],[1,'coin-item-gold']],z[38][3],[[2,'?:'],[[2,'&&'],[[7],[3,'turnCoin']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]],[1,'masked'],[1,'']],z[38][3],z[38][4],z[38][3],z[38][6],z[38][3],z[38][8]])
Z(z[34][5])
Z(z[35])
Z([a,z[41][1],z[41][2],z[41][3],z[41][4],z[41][5]])
Z(z[34][5])
Z(z[35])
Z(z[44])
Z(z[46])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'coin-item-'],[[7],[3,'index']]]])
Z([[7],[3,'square']])
Z([[7],[3,'showNotice']])
Z([[7],[3,'notices']])
Z([[7],[3,'rewardConfig']])
Z([[7],[3,'rewardType']])
Z([[7],[3,'showPGYModal']])
Z([3,'handleClosePGYModal'])
Z([3,'cashback-protocolModal'])
Z([[7],[3,'options12252']])
Z(z[64])
Z([[7],[3,'showSettingModal']])
Z([3,'closeSettingModal'])
Z([3,'onSwitchSubscribe'])
Z([[7],[3,'isSubscribe']])
Z(z[64])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_12=true;
var x=['./fup-cashback/com-home-pigcoins-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_12_1()
var a6B=_n('view')
_rz(z,a6B,'class',0,e,s,gg)
var o0B=_n('view')
_rz(z,o0B,'class',1,e,s,gg)
var fCC=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(o0B,fCC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,5,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,6,e,s,gg)){oBC.wxVkey=1
}
xAC.wxXCkey=1
oBC.wxXCkey=1
_(a6B,o0B)
var cDC=_n('view')
_rz(z,cDC,'class',7,e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'class',8,e,s,gg)
var cGC=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,11,e,s,gg)){oHC.wxVkey=1
var lIC=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(oHC,lIC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(oFC,cGC)
var aJC=_n('view')
_rz(z,aJC,'class',14,e,s,gg)
var eLC=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,17,e,s,gg)){bMC.wxVkey=1
var oNC=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(bMC,oNC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
_(aJC,eLC)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,20,e,s,gg)){tKC.wxVkey=1
var xOC=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var oPC=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(xOC,oPC)
_(tKC,xOC)
}
var fQC=_mz(z,'view',['bindtap',25,'class',1,'data-type',2],[],e,s,gg)
var cRC=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(fQC,cRC)
_(aJC,fQC)
tKC.wxXCkey=1
tKC.wxXCkey=3
_(oFC,aJC)
_(cDC,oFC)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,30,e,s,gg)){hEC.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',31,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,32,e,s,gg)){oTC.wxVkey=1
var cUC=_v()
_(oTC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_v()
_(tYC,b1C)
if(_oz(z,35,aXC,lWC,gg)){b1C.wxVkey=1
var o2C=_mz(z,'view',['animation',36,'catchtap',1,'class',2,'data-index',3,'data-item',4,'style',5],[],aXC,lWC,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,44,aXC,lWC,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,45,aXC,lWC,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(o2C,f5C)
if(_oz(z,46,aXC,lWC,gg)){f5C.wxVkey=1
}
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,o2C)
}
b1C.wxXCkey=1
return tYC
}
cUC.wxXCkey=2
_2z(z,33,oVC,e,s,gg,cUC,'item','index','{{item && item.id}}-{{item && item.cycleId}}-{{index}}')
}
else{oTC.wxVkey=2
var c6C=_v()
_(oTC,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_v()
_(o0C,aBD)
if(_oz(z,49,c9C,o8C,gg)){aBD.wxVkey=1
var tCD=_mz(z,'view',['animation',50,'catchtap',1,'class',2,'data-index',3,'data-item',4,'style',5],[],c9C,o8C,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,58,c9C,o8C,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,59,c9C,o8C,gg)){bED.wxVkey=1
}
var oFD=_v()
_(tCD,oFD)
if(_oz(z,60,c9C,o8C,gg)){oFD.wxVkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
oFD.wxXCkey=1
_(aBD,tCD)
}
aBD.wxXCkey=1
return o0C
}
c6C.wxXCkey=2
_2z(z,47,h7C,e,s,gg,c6C,'item','index','{{item && item.id}}-{{item && item.cycleId}}-{{index}}')
}
oTC.wxXCkey=1
_(hEC,hSC)
}
hEC.wxXCkey=1
_(a6B,cDC)
var xGD=_n('com-pgy-square-v3')
_rz(z,xGD,'square',61,e,s,gg)
_(a6B,xGD)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,62,e,s,gg)){t7B.wxVkey=1
var oHD=_mz(z,'com-pgy-noticebar-v3',['notices',63,'rewardConfig',1,'rewardType',2],[],e,s,gg)
_(t7B,oHD)
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,66,e,s,gg)){e8B.wxVkey=1
var fID=_mz(z,'com-pgy-protocol-layer',['bind:closePGYModal',67,'class',1,'options',2,'rewardConfig',3],[],e,s,gg)
_(e8B,fID)
}
var b9B=_v()
_(a6B,b9B)
if(_oz(z,71,e,s,gg)){b9B.wxVkey=1
var cJD=_mz(z,'com-home-setting-modal-v3',['bindcloseSettingModal',72,'bindswitchSubscribe',1,'isSubscribe',2,'rewardConfig',3,'rewardType',4],[],e,s,gg)
_(b9B,cJD)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
e8B.wxXCkey=1
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
_(r,a6B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-home-pigcoins-v3/index.wxml'] = [$gwx87_XC_12, './fup-cashback/com-home-pigcoins-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-home-pigcoins-v3/index.wxml'] = $gwx87_XC_12( './fup-cashback/com-home-pigcoins-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-home-pigcoins-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-home-pigcoins-v3/index.js";define("fup-cashback/com-home-pigcoins-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator");require("../../@babel/runtime/helpers/Arrayincludes");var e,n=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../js-const/index"),s=o.REBATE_TYPE,r=o.STYLE_V3,c=o.STYLE_V4,u=o.COLLECT_ERROR_CODE,d=o.REWARD_TYPE,l=o.DEFAULT_HOST,b=require("../js-utils/index"),h=b.toast,p=b.getCommonParams,f=b.getStorage,m=b.jumpView,g=b.observerMV,C=b.unObserverMV,v=b.event,y=b._get,w=b.getEnv,S=b.getQueryUrlFrom,_=require("../js-request/index").post,E=require("../js-lx/index").lx,D=require("../js-owl/index").monitor,x=null;Component({properties:{rewardType:{type:String,observer:function(t){var i=t===d.TUAN_COIN;this.setData({isTuanCoin:i,defaultEducation:i?"点击我了解如何玩转笔笔返~":"立减金可用于美团支付1:1抵扣现金~"})}},isNewVersion:{type:Boolean,value:!1,observer:function(t){this.setData({styleMap:t?c:r})}},rewardConfig:{type:Object},square:{type:Object},pigCoins:{type:Object,value:{},observer:function(t,i){t&&"{}"!==JSON.stringify(t)&&(JSON.stringify(t)!==JSON.stringify(i)&&this.initData(t),this.handleMV())}},notices:{type:Object,value:{},observer:function(t){this.setData({showNotice:t&&t.data&&t.data.adData&&t.data.adData.length>0})}},currentPointerType:{type:String}},observers:{bonusList:function(t){if(t)for(var i=0;i<t.length;i++){if("waimai-member"===t[i].userGroup){this.setData({curMemberBubble:i});break}this.setData({curMemberBubble:-1})}},curEducationIndex:function(){this.data.isTuanCoin||this.educationMV()}},data:{isTuanCoin:!1,styleMap:r,showSettingModal:!1,bonusBalance:"--",reward:"--",rewardTitle:"近30日累计已领",showBonusList:!1,bonusList:[],taskCanCollectCoins:[],collectCoinCount:0,clickCoinCount:0,showFunctionList:!1,cognitiveEducation:[],curEducationIndex:-1,curEducation:{},curEducationCoin:!1,curEducationClicking:!1,educationReported:[],coinEducation:"您有新消费返利，点击金币领取",defaultEducation:"",pigAnimation:"",subscribeCampaignId:"",showSubsribeIcon:!1,isSubscribe:0,turnCoin:!1,bubbleCanClick:!0,qiandaoBtnEnable:!1,qiandaoPointerLocalKey:"",hasShowMorePointer:!1,curHideBubble:-1,curAddBubble:-1,curMemberBubble:-1,moreBtnimageError:!1,taskModalAni:"",earnMoreInfo:{},showCycleDrawer:!1,cycleCampaign:{},otherCampaigns:{},signArr:[],canSign:!0,slideInAnimation:null,canClickSign:!0,showCashbackDrawer:!1,comerPointerAni:"",bubbleTurnAni:"",lightMoveAni:"",popTitleType:0,popup:0,showPGYModal:!1,options12252:{},isAutoSubscribe:!1,isPopupModal:!1,queryType:"collectedCount",showNotice:void 0,loading:!0},ready:function(){var t=this,i=getCurrentPages(),a=i&&i.length>0&&i[i.length-1].options||{};this.setData({isAutoSubscribe:"1"===a.subscribe,isPopupModal:"1"===a.popup}),setTimeout((function(){t.reportPigMv()}),200),v.on("notice:visible",(function(i){t.setData({showNotice:i})}))},pageLifetimes:{show:function(){this.startAutoChangeEducation(),this.reportPigMv()},hide:function(){this.stopAutoChangeEducation()}},detached:function(){this.stopAutoChangeEducation(),C(e)},methods:{reportPigMv:function(){E.mv("b_fup_epf21l1q_mv",this.formatPigLx())},formatPigLx:function(){return n({module_status:"0"},this.tuanLxParams())},gotoDetail:function(){E.mc("b_fup_0r0xo8ib_mc",n({pageinfo:2,biz_id:-999,config_id:-999,page_version:"2"},this.tuanLxParams())),m(this.data.rewardConfig.recordUrl)},initData:function(t){var i=t.overviewData,a=t.campainData;this.handleCoinList(a,i?i.data:{}),this.autoSubscribe(),this.autoPopModal(),x||this.slider();var e=this.computeBubble();this.setData({collectCoinCount:e,loading:!1})},handleMV:function(){var t=this;this.setData({educationReported:[]}),this.educationMV(),setTimeout((function(){e=g(t,".coin-item",(function(i){if(i.dataset){var a=i.dataset.item;t.handleCoinItemMV(a)}}))}),1e3)},tuanLxParams:function(){return{biz_id:41,promo_type:this.data.rewardConfig.tokenName}},handleCoinItemMV:function(t){if("赚更多"===t.title)E.mv("b_fup_k5a6faj4_mv",this.tuanLxParams());else if(t.isSubscribeCoin){var i=y(t,"trackingInfo.POSITION","{}");i=JSON.parse(i),E.mv("b_fup_05l6fhez_mv",this.formatSubscribeLx(i,{status:3}))}else E.mv("b_fup_byyilmx8_mv",this.formatCoinLx(t))},formatCoinLx:function(t){return n({pageinfo:2,page_version:"2",amount:t.amount,fly_text:"waimai-member"===t.userGroup?"美团会员":"-999",rebate_type:s[t.userGroup]||0,pay_type:t.payType||"-999"},this.tuanLxParams())},handleCoinItemMC:function(t){"赚更多"===t.title?E.mc("b_fup_k5a6faj4_mc",this.tuanLxParams()):t.isSubscribeCoin||E.mc("b_fup_byyilmx8_mc",this.formatCoinLx(t))},handleCoinList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=i.bonusList||[],e=a.length,o=[],s=[],r=y(t,"otherCampaigns.messageSubscribe");r&&"{}"!==r?(r=JSON.parse(r),this.setData({subscribeCampaignId:r.campaignId}),r=[r=n(n({},r),{},{isSubscribeCoin:!0})]):r=[],e&&"赚更多"===a[e-1].title?(o=[],s=a.slice(0,e-1)):(o=[],s=a);var c=[].concat(o),u=r.concat(s),d=c.length,l=4-d,b=u.slice(0,l),h=b.concat(c),p=u.slice(l);v.emit("bonusInit",{type:h.length>0}),this.setData({curEducationCoin:s&&s.length>0,availableCoupon:i.availableCoupon||"--",bonusBalance:i.bonusBalance||"--",cognitiveEducation:i.cognitiveEducation,earnMoreInfo:i.button,cycleCampaign:t.data,otherCampaigns:t.otherCampaigns,bonusList:h,showBonusList:h.length>0,extraBonusList:p,taskCanCollectCoins:u,curHideBubble:-1,curAddBubble:-1,rewardTitle:i.rewardDetail?i.rewardDetail.content.replace("##".concat(i.rewardDetail.queryType,"##"),""):"近30日累计已领",reward:i.rewardDetail?i.rewardDetail.replaceContext:"--",queryType:i.rewardDetail?i.rewardDetail.queryType:"collectedCount"})},autoSubscribe:function(){this.data.isAutoSubscribe&&this.switchSubscribe(1)},autoPopModal:function(){this.data.isPopupModal&&!this.data.isAutoSubscribe&&this.judgeShowTaskModal()},educationMV:function(){var t,i=this.data,a=i.curEducationIndex,e=i.defaultEducation,o=i.curEducation,s=void 0===o?{}:o,r=i.educationReported,c=i.curEducationCoin,u=i.coinEducation;i.isTuanCoin?t=n({display_name:e,config_id:"-999"},this.tuanLxParams()):c?t=n({display_name:u,config_id:"-999"},this.tuanLxParams()):!r.includes(a)&&a>-1&&(r.push(a),t=n(n({},this.tuanLxParams()),{},{display_name:s.content||e||"-999",biz_id:0===s.bizId?0:s.bizId||"-999",config_id:0===s.configId?0:s.configId||"-999"}),this.setData({educationReported:r})),E.mv("b_fup_dphwtczu_mv",t)},reportMc:function(){E.mc("b_fup_epf21l1q_mc",this.formatPigLx())},onclickPig:function(){var t=this.data,i=t.cognitiveEducation,a=void 0===i?[]:i,e=t.curEducationCoin,n=t.curEducationClicking;if(t.isTuanCoin)return this.reportMc(),void m("https://cube.meituan.com/cube/block/5e6815278af5/274273/index.html",1);n||(e?this.reportMc():!a||a.length<1?this.stopAutoChangeEducation():(this.reportMc(),this.setData({curEducationClicking:!0}),this.startAutoChangeEducation()))},startAutoChangeEducation:function(){var t=this;this.stopAutoChangeEducation();var i=this.data,a=i.cognitiveEducation,e=void 0===a?[]:a;i.isTuanCoin||(this.showNextNotice(),e.length<2||(x=setInterval((function(){t.showNextNotice()}),5e3)))},stopAutoChangeEducation:function(){x&&clearInterval(x)},slider:function(){this.setData({curEducationIndex:0});var t=this.data.cognitiveEducation,i=void 0===t?[]:t;i.length>=1&&this.setData({curEducation:i[0]}),this.startAutoChangeEducation()},showNextNotice:function(){var t=this,i=this.data,a=i.cognitiveEducation,e=void 0===a?[]:a,n=i.curEducationCoin,o=i.curEducationIndex;i.curEducationClicking;if(!n){var s=e.length;o<s-1?o++:o=0,this.animate(".cashback-home-header-tip",[{opacity:1,offset:0},{opacity:0,offset:1}],300,(function(){t.setData({curEducationIndex:o,curEducation:e[o],curEducationClicking:!1}),t.animate(".cashback-home-header-tip",[{opacity:0,offset:0},{opacity:1,offset:1}],200)}))}},turnCoinAnimation:function(){var t=this;this.animate&&this.animate(".marked-coin-highlight",[{translate:[0,0]},{translate:[116,70]}],1e3),setTimeout((function(){t.clearAnimation&&t.clearAnimation(".marked-coin-highlight",{translate:!0})}),2e3)},getBalance:function(){var t=this;console.log("执行获取余额");try{_("/conch/paybonus/collectOverview",{queryType:this.data.queryType||"collectedCount",rewardType:this.data.rewardType,needFlush:1}).then((function(i){"success"===i.status&&t.setData({cognitiveEducation:i.data.cognitiveEducation||t.data.cognitiveEducation,reward:i.data.replaceText})})).catch((function(t){D.reportAjaxError(t)})),_("/conch/paybonus/balance",{rewardType:this.data.rewardType}).then((function(i){"success"===i.status&&t.setData({bonusBalance:i.data.bonusBalance,availableCoupon:i.data.availableCoupon})})).catch((function(t){D.reportAjaxError(t)}))}catch(t){D.reportJsError(t)}},collectCoins:function(t){var i=t.currentTarget.dataset,a=i.item,e=i.index;this.data.bubbleCanClick&&(this.setData({bubbleCanClick:!1}),this.handleCoinItemMC(a),v.emit("pointerChange","coin-item-0"),a.isSubscribeCoin?this.switchSubscribe(1,a,e):this.fetchCollectDefault(a,e))},fetchCollectDefault:function(t,i){var a=this;console.warn("collectstart"),console.time("collectstart"),p().then((function(e){e=Object.assign(e,{bonusId:t.id,couponList:JSON.stringify(t.coupons||[])});var n="/conch/paybonus/collect";_(n,e).then((function(e){console.timeEnd("collectend"),console.warn("collectend"),e&&"success"===e.status&&e.data?(h("领取成功"),a.animationCollect(t,i)):e&&"fail"===e.status&&e.error.code===u.PROGRESSING?(a.animationCollect(t,i),h("奖励发放中，请稍后查看吧")):e&&"fail"===e.status&&e.error.code===u.DUPLICATE?a.animationCollect(t,i):(h("服务器开小差啦，请稍后再试"),a.setData({bubbleCanClick:!0}))})).catch((function(t){D.reportAjaxError(t,"金币领取异常",{url:n}),a.setData({bubbleCanClick:!0})}))}))},querySubscribeStatus:function(){var t=this;return a(i().mark((function a(){var e;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:try{e=t.data.subscribeCampaignId?{campaignId:t.data.subscribeCampaignId}:{},_("/conch/paybonus/subscribe/wx/query",e).then((function(i){var a=i&&"success"===i.status&&i.data.status;t.setData({isSubscribe:a})})).catch((function(t){D.reportAjaxError(t)}))}catch(t){D.reportJsError(t)}case 1:case"end":return i.stop()}}),a)})))()},onSwitchSubscribe:function(t){var i=t.detail.isSubscribe;this.switchSubscribe(i)},switchSubscribe:function(t){var i=this;this.setData({isSubscribe:t});try{var a={status:t};this.data.subscribeCampaignId&&(a.campaignId=this.data.subscribeCampaignId),_("/conch/paybonus/subscribe/wx/change",a).then((function(e){var n=e&&e.error&&"奖励稍后发放至您的立减金"===e.error.message;e&&"success"===e.status&&0===t?h("已取消活动获奖通知"):e&&1===t&&("success"===e.status||n)?a.campaignId&&(i.data.isAutoSubscribe?i.data.isAutoSubscribe&&(h("返利订阅已开启，可在右上角-消息订阅取消"),n&&setTimeout((function(){h("订阅奖励正在发放，请稍候")}),2e3)):h("已开启消息通知，奖励稍后发放至您的"+i.data.rewardConfig.tokenName),i.subscribeAnimation()):(h(e&&e.error&&e.error.message||"系统开小差啦，请稍后重试"),i.handleSubscribeBubbleMC(5)),i.setData({bubbleCanClick:!0})})).catch((function(t){D.reportAjaxError(t),i.setData({bubbleCanClick:!0})}))}catch(t){h("系统开小差啦，请稍后重试"),D.reportJsError(t)}},formatSubscribeLx:function(t,i){return n(n({},this.tuanLxParams()),{},{type:"订阅金币",pageinfo:2,page_version:"2",scene_type:this.data.isAutoSubscribe?1:0,pos_id:11920,ad_id:t.position,campaign_id:t.campaign_id,fin_biz:"fup",biz_id:t.product_id,campaign_platform:t.campaign_platform||"jingwan",utm_source:t.utm_source},i)},handleSubscribeBubbleMC:function(t){var i=this.data.bonusList[0]||{};if(i.isSubscribeCoin){var a=y(i,"trackingInfo.POSITION","{}");a=JSON.parse(a),E.mc("b_fup_05l6fhez_mc",this.formatSubscribeLx(a,{status:t}))}},subscribeAnimation:function(){var i=this,a=this.data.bonusList[0]||{};if(a.isSubscribeCoin){this.handleSubscribeBubbleMC(4),this.setData({turnCoin:!0}),this.turnCoinAnimation();var e={amount:"",title:"开启成功",isSubscribeCoin:!0};setTimeout((function(){i.setData(t({},"bonusList[".concat(0,"]"),e)),i.setData({showSubsribeIcon:!0,subscribeCampaignId:""})}),500),setTimeout((function(){i.setData({turnCoin:!1})}),1e3),setTimeout((function(){i.animationCollect(a,0)}),2500)}},animationCollect:function(t,i){var a=this;console.warn("collectanimatestart"),this.executeBubbleTransition(i,(function(){console.warn("collectanimateend"),a.doAddSum(t);var e=a.data,o=e.extraBonusList,s=e.bonusList;if(o&&o.length){var r=o.shift();s.splice(i,1),s.splice(i,0,r),a.setData({bonusList:s,curAddBubble:i}),a.showCoinAnimation(i),a.handleCoinItemMV(r)}else s.splice(i,1,n(n({},s[i]),{},{isHidden:!0})),a.setData({bonusList:s});var c=a.data.curEducationCoin,u=!1,d=!1;s.forEach((function(t){t.isSubscribeCoin||t.isHidden||(u=!0),(t.isSubscribeCoin&&"开启成功"!==t.title||!t.isHidden)&&(d=!0)})),u?c=!0:c&&(c=!1,a.slider()),a.setData({curEducationCoin:c,curHideBubble:-1,clickCoinCount:a.data.clickCoinCount+1}),d||(a.animate(".cashback-home-content-coins",[{offset:0,height:"171rpx"},{offset:1,height:"16rpx"}],300),setTimeout((function(){a.setData({showBonusList:!1})}),300)),a.judgeShowTaskModal(t,!d),a.getBalance()}))},computeBubble:function(){var t=this.data,i=t.bonusList,a=void 0===i?[]:i,e=t.extraBonusList;return[].concat(a,void 0===e?[]:e).length-0||0},judgeShowTaskModal:function(t,i){var a=this.data,e=a.isPopupModal,n=a.isAutoSubscribe,o=(a.collectCoinCount,a.clickCoinCount,this.computeBubble());(i||!o||e||n)&&this.setData({showPGYModal:!0,options12252:{reportData:{from:S().from,config_id:"-999",activity_from:"jingwan"}}})},judgePGYModal:function(t){var i=this;try{var a=0;a=this.data.isAutoSubscribe?2:this.data.isPopupModal?1:0,_("/conch/paybonus/popupStatus",t).then((function(t){if(t&&"success"===t.status){var e=f("popupCount");i.setData({showPGYModal:!!t.data&&t.data.status,options12252:{appkey:"com.sankuai.fup.fe",reportData:{from:S().from,config_id:"-999",activity_from:"jingwan"},blockDay:t.data?t.data.blockDay:0,noNeedCityId:!0,disableCombine:!0,popTitleType:a,popupCount:null===e?0:e}})}})).catch((function(t){D.reportAjaxError(t)}))}catch(t){D.reportJsError(t)}},executeBubbleTransition:function(t,i){var a=this;this.setData({curHideBubble:t});var e=".dispear-coin";this.animate(e,[{offset:0,opacity:1,scale:[1,1]},{offset:1,opacity:0,scale:[0,0],top:"-130rpx",left:"55rpx"}],300,(function(){var o=a.data.bonusList;o.splice(t,1,n(n({},o[t]),{},{isHidden:!0})),a.setData({bonusList:o,bubbleCanClick:!0}),a.clearAnimation(e),i&&i()}))},showCoinAnimation:function(t){var i=this;setTimeout((function(){var a=(i.data.styleMap[4]||{})[t]||{};i.animate(".add-coin",[{opacity:0,offset:0,left:a.left,top:a.top},{opacity:1,offset:1,left:a.left,top:a.top}],200,(function(){i.setData({curAddBubble:-1,isAutoSubscribe:!1,isPopupModal:!1})}))}),100)},doAddSum:function(t){var i=this;if("--"!==this.data.bonusBalance&&t&&this.data.rewardType!==d.TUAN_COIN){var a=Number(this.data.bonusBalance);if(Number(t.amount)>=.1)var e=Number((Number(t.amount)/10).toFixed(2)),n=Number((a+Number(t.amount)).toFixed(2)),o=setInterval((function(){a+=e,i.setData({bonusBalance:a.toFixed(2)}),a>=n&&(clearInterval(o),i.setData({bonusBalance:n.toFixed(2)}))}),50);else{var s=Number(t.amount);a+=s,this.setData({bonusBalance:a.toFixed(2)})}}},openPageHandler:function(t){switch(t.currentTarget.dataset.type){case"rule":E.mc("b_fup_bssi63jq_mc",this.tuanLxParams()),m(this.data.rewardConfig.ruleUrl,1);break;case"setting":this.setData({showSettingModal:!0}),E.mc("b_fup_ei83h7oj_mc",this.tuanLxParams()),this.forbidScrollThrow(),this.querySubscribeStatus()}},calCoinStyle:function(t,i){var a=(this.data.styleMap[i]||{})[t]||{};return"left: ".concat(a.left,"; top: ").concat(a.top,";")},closeSettingModal:function(){this.unlockScroll(),this.setData({showSettingModal:!1})},clickCouponList:function(){var t=w(),i="".concat(l[t],"/resource/promotion-gathering/index.html");m(i)},clickOldBonusList:function(){this.data.isNewVersion||this.gotoDetail()},clickNewBonusList:function(){this.data.isNewVersion&&this.gotoDetail()},forbidScrollThrow:function(){v.emit("forbiddenPage",!0)},unlockScroll:function(){v.emit("forbiddenPage",!1)},handleClosePGYModal:function(){this.setData({showPGYModal:!1})}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-home-pigcoins-v3/index.js'});require("fup-cashback/com-home-pigcoins-v3/index.js");$gwx87_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_13 || [];
function gz$gwx87_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_13=true;
var x=['./fup-cashback/com-home-setting-modal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxml'] = [$gwx87_XC_13, './fup-cashback/com-home-setting-modal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxml'] = $gwx87_XC_13( './fup-cashback/com-home-setting-modal-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-home-setting-modal-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-home-setting-modal-v3/index.js";define("fup-cashback/com-home-setting-modal-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-lx/index").lx;Component({properties:{rewardType:{type:String},rewardConfig:{type:Object},isSubscribe:{type:Number,value:0,observer:function(t,e){t!==e&&this.setData({status:t})}}},data:{status:0},ready:function(){this.setData({status:this.data.isSubscribe}),this.reportMv()},pageLifetimes:{show:function(){this.reportMv()},hide:function(){}},methods:{reportMv:function(){e.mv("b_fup_z3ycp1l8_mv",this.formatLx())},formatLx:function(){return{biz_id:41,promo_type:this.data.rewardConfig.tokenName}},closeModal:function(){this.triggerEvent("closeSettingModal"),e.mc("b_fup_83rva5jo_mc",this.formatLx())},switchSubscribe:function(){e.mc("b_fup_jwnyw4q9_mc",t({type:this.data.isSubscribe?2:1},this.formatLx())),this.triggerEvent("switchSubscribe",{isSubscribe:this.data.isSubscribe?0:1})}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-home-setting-modal-v3/index.js'});require("fup-cashback/com-home-setting-modal-v3/index.js");$gwx87_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_14 || [];
function gz$gwx87_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_14=true;
var x=['./fup-cashback/com-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-modal/index.wxml'] = [$gwx87_XC_14, './fup-cashback/com-modal/index.wxml'];else __wxAppCode__['fup-cashback/com-modal/index.wxml'] = $gwx87_XC_14( './fup-cashback/com-modal/index.wxml' );
	;__wxRoute = "fup-cashback/com-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-modal/index.js";define("fup-cashback/com-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{modalInfo:{type:Object,default:function(){return{}}}},data:{text:"demo"},attached:function(){},methods:{btnCick:function(){this.triggerEvent("btnClick")},closeModal:function(){this.triggerEvent("closeModal",this.modalInfo)}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-modal/index.js'});require("fup-cashback/com-modal/index.js");$gwx87_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_15 || [];
function gz$gwx87_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cube-container'])
Z([[6],[[7],[3,'cubeData']],[3,'length']])
Z([[7],[3,'cubeData']])
Z([[7],[3,'index']])
Z([3,'handleClickImg'])
Z([3,'cube-item'])
Z(z[3])
Z([[7],[3,'item']])
Z(z[3])
Z(z[7])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'img']])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_15=true;
var x=['./fup-cashback/com-pgy-cube/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_15_1()
var oND=_n('view')
_rz(z,oND,'class',0,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,1,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(oND,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-item',3],[],bSD,eRD,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,10,bSD,eRD,gg)){fWD.wxVkey=1
var cXD=_n('image')
_rz(z,cXD,'src',11,bSD,eRD,gg)
_(fWD,cXD)
}
fWD.wxXCkey=1
fWD.wxXCkey=3
_(oTD,oVD)
return oTD
}
aPD.wxXCkey=4
_2z(z,2,tQD,e,s,gg,aPD,'item','index','{{index}}')
lOD.wxXCkey=1
_(r,oND)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-cube/index.wxml'] = [$gwx87_XC_15, './fup-cashback/com-pgy-cube/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-cube/index.wxml'] = $gwx87_XC_15( './fup-cashback/com-pgy-cube/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-cube/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-cube/index.js";define("fup-cashback/com-pgy-cube/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../js-utils/index"),a=e.jumpView,n=e.observerMV,i=e.unObserverMV,d=e.getEnv,r=e.getQueryUrlFrom,o=new(0,require("../js-pgyStatManage/index").CommonStatManager),u=r().from;Component({properties:{cube:{type:Object,value:"",observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)?this.handleAdData(t):this.handleCubeMV())}}},data:{cubeData:[]},methods:{handleAdData:function(t){if(0===t.code&&t.data&&t.data.adData){o.init(t.data.adData,t.posId,u,t.data.comConfig,t.data.strategy,d());var e=t.data.comConfig.maxCount||8,a=t.data.adData.slice(0,e),n=a.length;t.data.comConfig.isEven&&(1===n?a=[]:n%2&&(a=a.slice(0,n-1))),this.setData({cubeData:a})}},handleClickImg:function(t){var e=t.currentTarget.dataset,n=e.item,i=e.index,d=n&&n.contents||{},r=d.url||"-999",u=d.bizId||"-999";a(n.contents.url),o.moduleClick(i,{landing_url:r,product_id:u,biz_id:u})},handleCubeMV:function(){var e=this;setTimeout((function(){t=n(e,".cube-item",(function(t){if(t){var e=t.dataset,a=e.index,n=e.item,i=n&&n.contents||{},d=i.url||"-999",r=i.bizId||"-999";o.moduleShow(a,{landing_url:d,product_id:r,biz_id:r})}}))}),1e3)}},ready:function(){this.handleCubeMV()},detached:function(){i(t)}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-cube/index.js'});require("fup-cashback/com-pgy-cube/index.js");$gwx87_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_16 || [];
function gz$gwx87_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'diamondData']],[3,'length']])
Z([[7],[3,'diamondData']])
Z([[7],[3,'index']])
Z([3,'handleClick'])
Z([3,'diamond-item'])
Z(z[2])
Z([[7],[3,'item']])
Z(z[2])
Z(z[6])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'img']])
Z(z[6])
Z(z[9])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'bubbleTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_16=true;
var x=['./fup-cashback/com-pgy-diamond/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_16_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_v()
_(oZD,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-item',3],[],a4D,l3D,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,9,a4D,l3D,gg)){o8D.wxVkey=1
var o0D=_mz(z,'image',['data-item',10,'src',1],[],a4D,l3D,gg)
_(o8D,o0D)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,12,a4D,l3D,gg)){x9D.wxVkey=1
}
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
_(t5D,b7D)
return t5D
}
c1D.wxXCkey=4
_2z(z,1,o2D,e,s,gg,c1D,'item','index','{{index}}')
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-diamond/index.wxml'] = [$gwx87_XC_16, './fup-cashback/com-pgy-diamond/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-diamond/index.wxml'] = $gwx87_XC_16( './fup-cashback/com-pgy-diamond/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-diamond/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-diamond/index.js";define("fup-cashback/com-pgy-diamond/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-utils/index"),a=t.jumpView,e=t.observerMV,n=t.unObserverMV,i=t.getEnv,d=t.getQueryUrlFrom,o=new(0,require("../js-pgyStatManage/index").CommonStatManager),r=d().from,s=null;Component({properties:{diamond:{type:Object,value:{},observer:function(t,a){t&&(JSON.stringify(t)!==JSON.stringify(a)&&this.handleAdData(t),this.handleDiamondMV())}}},data:{diamondData:[]},methods:{handleAdData:function(t){if(0===t.code&&t.data&&t.data.adData){o.init(t.data.adData,t.posId,r,t.data.comConfig,t.data.strategy,i());var a=t.data.comConfig.maxCount||8,e=t.data.adData.slice(0,a);t.data.comConfig.isEven&&(1===e.length?e=[]:e.length%2&&(e=e.slice(0,e.length-2))),this.setData({diamondData:e})}},handleClick:function(t){var e=t.currentTarget.dataset.item,n=t.currentTarget.dataset.index,i=e&&e.contents||{},d=i.url||"-999",r=i.bizId||"-999";o.moduleClick(n,{landing_url:d,product_id:r,biz_id:r}),"4001"!==e.contents.bizId&&a(e.contents.url)},handleDiamondMV:function(){var t=this;setTimeout((function(){s=e(t,".diamond-item",(function(t){var a=t.dataset,e=a.index,n=a.item,i=n&&n.contents||{},d=i.url||"-999",r=i.bizId||"-999";o.moduleShow(e,{landing_url:d,product_id:r,biz_id:r})}))}),1e3)}},detached:function(){n(s)}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-diamond/index.js'});require("fup-cashback/com-pgy-diamond/index.js");$gwx87_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_17 || [];
function gz$gwx87_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'newData']],[3,'length']])
Z([3,'_T _U _V _W _X _Y _Z'])
Z([3,'_c _R _Oa _Pa -h'])
Z([[7],[3,'isTuanCoin']])
Z([[2,'!'],[[7],[3,'isTuanCoin']]])
Z(z[4])
Z([3,'_c _T _aa'])
Z([[7],[3,'newData']])
Z([3,'id'])
Z([3,'taskClicked'])
Z([3,'pgy-components-independent-task'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[11])
Z(z[12])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'rewardValue']])
Z(z[15])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'task-card-'],[[7],[3,'index']]]])
Z([[2,'<'],[[6],[[7],[3,'newData']],[3,'length']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_17=true;
var x=['./fup-cashback/com-pgy-independent-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_17_1()
var cBE=_v()
_(r,cBE)
if(_oz(z,0,e,s,gg)){cBE.wxVkey=1
var hCE=_n('view')
_rz(z,hCE,'class',1,e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',2,e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,3,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,4,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(oDE,lGE)
if(_oz(z,5,e,s,gg)){lGE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
_(hCE,oDE)
var aHE=_n('view')
_rz(z,aHE,'class',6,e,s,gg)
var eJE=_v()
_(aHE,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_mz(z,'view',['bindtap',9,'class',1,'data-index',2,'data-item',3],[],xME,oLE,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,15,xME,oLE,gg)){hQE.wxVkey=1
var oRE=_v()
_(hQE,oRE)
if(_oz(z,16,xME,oLE,gg)){oRE.wxVkey=1
var cSE=_v()
_(oRE,cSE)
if(_oz(z,17,xME,oLE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
}
oRE.wxXCkey=1
}
hQE.wxXCkey=1
_(oNE,cPE)
return oNE
}
eJE.wxXCkey=2
_2z(z,7,bKE,e,s,gg,eJE,'item','index','id')
var tIE=_v()
_(aHE,tIE)
if(_oz(z,18,e,s,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
_(hCE,aHE)
_(cBE,hCE)
}
cBE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-independent-v3/index.wxml'] = [$gwx87_XC_17, './fup-cashback/com-pgy-independent-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-independent-v3/index.wxml'] = $gwx87_XC_17( './fup-cashback/com-pgy-independent-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-independent-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-independent-v3/index.js";define("fup-cashback/com-pgy-independent-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t,e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),a=require("../js-utils/index"),n=a.jumpView,i=a.observerMV,s=a.unObserverMV,r=a.getEnv,o=a.toast,d=a.getQueryUrlFrom,c=a.event,u=require("../js-request/index"),p=u.getAdSDK,m=u.request,f=require("../js-pgyStatManage/index").CommonStatManager,g=require("../js-const/index"),h=g.SDK_AD_HOST,l=g.REWARD_TYPE,y=new f,v=d().from;Component({properties:{rewardConfig:{type:Object},rewardType:{type:String,observer:function(t){t&&this.setData({isTuanCoin:t===l.TUAN_COIN})}},independentTask:{type:Object,value:{},observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)&&this.handleAdData(t),this.handleTaskMV())}},currentPointerType:{type:String}},data:{newData:[],isTuanCoin:!1},created:function(){this.listenTaskFinish(),e.loadFontFace({family:"MFYuanHei",source:"https://s3plus.meituan.net/fup-static/MFYuanHei_Noncommercial-Regular.ttf"})},detached:function(){s(t)},methods:{getAdData:function(){var t=this;p({posId:this.data.rewardConfig.pgyIndependentTask,utmSource:v}).then((function(e){0===e.code&&e.data&&e.data.adData&&t.handleAdData(e)}))},handleAdData:function(t){if(0===t.code&&t.data&&t.data.adData){var e=[];t.data.adData.length>0&&(e=t.data.adData.slice(0,2)),this.setData({newData:e||[]}),c.emit("taskCardChange",{type:e.length}),y.init(t.data.adData,t.posId,v,t.data.comConfig,t.data.strategy,r())}},taskClicked:function(t){var e=t.currentTarget.dataset.item,a=t.currentTarget.dataset.index;c.emit("pointerChange","task-card-0");var i=(e&&e.contents||{}).url||"-999";if(this.emitEvent("userTaskClick",{userId:e.userId,jumpTimestamp:Date.parse(new Date),campaignId:e.campaignId,posId:this.data.rewardConfig.pgyIndependentTask,utm_source:e.utmSource,missionType:e.contents?e.contents.missionType:"",url:i}),y.moduleClick(a,this.formatLx(e,a),"b_fup_yvg246c2_mc",{},!0,!0),e&&e.contents&&e.contents.generalParametersMissionListData){var s=JSON.parse(e.contents.generalParametersMissionListData),r=s&&s[0];if(r&&2===r.joinType&&1===r.userMissionStatus){var o=r.missionId;return void this.accpectMission(o,e.contents.url)}}n(i)},accpectMission:function(t,e){m("/mission/acceptMission",{missionId:t,utmSource:v},"post",{"content-type":"application/json"},h).then((function(t){t.code&&t.data&&[0,200].includes(t.code)&&[1,2].includes(t.data.status)?n(e):o("系统开小差啦，请稍后重试~")})).catch((function(){o("系统开小差啦，请稍后重试~")}))},emitEvent:function(t,e){try{this.triggerEvent(t,e),c.emit(t,e)}catch(t){setTimeout((function(){throw t}),0)}},listenTaskFinish:function(){var t=this;c.on("taskFinish",(function(){t.getAdData()}))},formatLx:function(t,e){return{index:e,biz_id:(t&&t.contents||{}).bizId||"-999",module_status:"0",promo_type:this.data.rewardConfig.tokenName}},handleTaskMV:function(){var e=this;setTimeout((function(){t=i(e,".pgy-components-independent-task",(function(t){if(t){var a=t.dataset,n=a.index,i=a.item;y.moduleShow(n,e.formatLx(i,n),{},"b_fup_yvg246c2_mv",!0)}}))}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-independent-v3/index.js'});require("fup-cashback/com-pgy-independent-v3/index.js");$gwx87_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_18 || [];
function gz$gwx87_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'bannerData']],[3,'length']])
Z([3,'_Jb _n _o _c _dd _Mg _cb _X _Ng'])
Z([[7],[3,'showDesc']])
Z([[7],[3,'showData']])
Z([3,'id'])
Z([3,'onImgClick'])
Z([3,'pgy-components-info-banner'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[7])
Z(z[8])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'icon']])
Z([3,'_Sg _zc -W'])
Z(z[11])
Z([3,'_Tg _c _dd _d _o _Ug _Vg _Wg _Xg -X'])
Z([[6],[[7],[3,'item']],[3,'contents']])
Z(z[15])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'contents']],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'button']]])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'task-list-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'bannerData']],[3,'length']],[1,3]],[[2,'!'],[[7],[3,'showAll']]]])
Z([3,'onShowAll'])
Z([3,'_wd _xd'])
Z([3,'https://p1.meituan.net/travelcube/31752f9b1c78cf880b57283609781f61299.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_18=true;
var x=['./fup-cashback/com-pgy-infobannertab-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_18_1()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
var aVE=_n('view')
_rz(z,aVE,'class',1,e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,2,e,s,gg)){tWE.wxVkey=1
}
var bYE=_v()
_(aVE,bYE)
var oZE=function(o2E,x1E,f3E,gg){
var h5E=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'data-item',3],[],o2E,x1E,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,11,o2E,x1E,gg)){o6E.wxVkey=1
var o8E=_mz(z,'image',['class',12,'src',1],[],o2E,x1E,gg)
_(o6E,o8E)
}
var l9E=_n('view')
_rz(z,l9E,'class',14,o2E,x1E,gg)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,15,o2E,x1E,gg)){a0E.wxVkey=1
}
var tAF=_v()
_(l9E,tAF)
if(_oz(z,16,o2E,x1E,gg)){tAF.wxVkey=1
}
a0E.wxXCkey=1
tAF.wxXCkey=1
_(h5E,l9E)
var c7E=_v()
_(h5E,c7E)
if(_oz(z,17,o2E,x1E,gg)){c7E.wxVkey=1
var eBF=_v()
_(c7E,eBF)
if(_oz(z,18,o2E,x1E,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
}
o6E.wxXCkey=1
o6E.wxXCkey=3
c7E.wxXCkey=1
_(f3E,h5E)
return f3E
}
bYE.wxXCkey=4
_2z(z,3,oZE,e,s,gg,bYE,'item','index','id')
var eXE=_v()
_(aVE,eXE)
if(_oz(z,19,e,s,gg)){eXE.wxVkey=1
var bCF=_mz(z,'image',['bindtap',20,'class',1,'src',2],[],e,s,gg)
_(eXE,bCF)
}
else{eXE.wxVkey=2
}
tWE.wxXCkey=1
eXE.wxXCkey=1
eXE.wxXCkey=3
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-infobannertab-v3/index.wxml'] = [$gwx87_XC_18, './fup-cashback/com-pgy-infobannertab-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-infobannertab-v3/index.wxml'] = $gwx87_XC_18( './fup-cashback/com-pgy-infobannertab-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-infobannertab-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-infobannertab-v3/index.js";define("fup-cashback/com-pgy-infobannertab-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t,e=require("../../@babel/runtime/helpers/toConsumableArray"),n=require("../js-utils/index"),i=n.jumpView,a=n.observerMV,r=n.unObserverMV,s=n.getEnv,o=n.toast,u=n.getQueryUrlFrom,c=n.event,d=require("../js-request/index"),m=d.getAdSDK,l=d.request,f=require("../js-const/index"),p=f.SDK_AD_HOST,h=f.REWARD_TYPE,g=require("../js-pgyStatManage/index").CommonStatManager,y=require("../js-lx/index").lx,w=new g,v=u().from;Component({properties:{rewardType:{type:String,value:"",observer:function(t){t&&this.setData({showDesc:t===h.BONUS})}},rewardConfig:{type:Object},tasklist:{type:Object,value:{},observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)&&this.handleAdData(t),this.infoBannerMV())}},currentPointerType:{type:String}},data:{showData:[],showAll:!1,bannerData:[],totalMoney:0,showDesc:!1},ready:function(){this.listenTaskFinish()},methods:{listenTaskFinish:function(){var t=this;c.on("taskFinish",(function(){t.getAdData()}))},handleAdData:function(t){if(0===t.code&&t.data&&t.data.adData){var n=t.data,i=n.adData,a=n.comConfig,r=n.strategy;w.init(i,this.data.rewardConfig.pgyTaskList,v,a,r,s()),this.setData({totalMoney:(i||[]).reduce((function(t,e){return t+Number(e&&e.contents&&e.contents.rewardValue||0)}),0).toFixed(2),showData:this.data.showAll?e(i):i.slice(0,3),bannerData:i}),c.emit("taskListChange",{type:i.length})}},getAdData:function(){var t=this;m({posId:this.data.rewardConfig.pgyTaskList,utmSource:v}).then((function(e){t.handleAdData(e)}))},onShowAll:function(){y.mc("b_fup_smrqdk4x_mc",{biz_id:41,promo_type:this.data.rewardConfig.tokenName}),this.setData({showData:e(this.data.bannerData),showAll:!0}),this.infoBannerMV({type:"more"})},format:function(t){return Number(t.toFixed(2))||0},infoBannerMV:function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=n.type;setTimeout((function(){t=a(e,".pgy-components-info-banner",(function(t){var n=t.dataset,a=n.index,r=n.item;"more"===i&&a<3||w.moduleShow(a,e.formatLx(r,a),{},"b_fup_6fmcus3r_mv",!0)}))}),1e3)},formatLx:function(t,e){var n=t&&t.contents||{},i=t.more||{};return{display_name:n&&n.title,activity_id:i.activityId||t.id||-999,activity_from:"jingwan",config_id:i.configId||-999,biz_id:i.bizId||n.bizId||-999,amount:n.rewardValue?n.rewardValue:"",landing_url:n.url,forward_url:n.url,product_id:i.bizId||n.bizId||-999,index:e,page_version:2,extension:{amount:n.rewardValue?n.rewardValue:""},utm_source:t.utmSource||-999,promo_type:this.data.rewardConfig.tokenName,trigger_type:-999}},onImgClick:function(t){var e=t.currentTarget.dataset,n=e.item,a=e.index;if(n){if(c.emit("pointerChange","task-list-0"),this.emitEvent("userTaskClick",{userId:n.userId,jumpTimestamp:Date.parse(new Date),campaignId:n.campaignId,posId:this.data.rewardConfig.pgyTaskList,utm_source:n.utmSource,missionType:n.contents?n.contents.missionType:"",url:n.contents.url}),w.moduleClick(a,this.formatLx(n,a),"b_fup_6fmcus3r_mc",{},!0,!0),n&&n.contents&&n.contents.generalParametersMissionListData){var r=JSON.parse(n.contents.generalParametersMissionListData),s=r&&r[0];if(s&&2===s.joinType&&1===s.userMissionStatus){var o=s.missionId;return void this.accpectMission(o,n.contents.url)}}console.log("jumpview"+n.contents.url),i(n.contents.url)}},emitEvent:function(t,e){try{c.emit(t,e)}catch(t){setTimeout((function(){throw t}),0)}},accpectMission:function(t,e){l("/mission/acceptMission",{missionId:t,utmSource:v},"post",{"content-type":"application/json"},p).then((function(t){t.code&&t.data&&[0,200].includes(t.code)&&[1,2].includes(t.data.status)?i(e):o("系统开小差啦，请稍后重试~")})).catch((function(){o("系统开小差啦，请稍后重试~")}))}},detached:function(){r(t)}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-infobannertab-v3/index.js'});require("fup-cashback/com-pgy-infobannertab-v3/index.js");$gwx87_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_19 || [];
function gz$gwx87_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_Tf _X _Uf _Vf _Wf _c _Q _R _b _d'])
Z([a,[3,'background-color: '],[[2,'||'],[[6],[[7],[3,'colorConfig']],[3,'color']],[1,'#f5f5f5']]])
Z([[7],[3,'lists']])
Z([3,'id'])
Z([3,'onClick'])
Z([3,'cashback-home-notice-content-swiper'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[6])
Z(z[7])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'contents']]])
Z([3,'_yd _ag _bg _Fe'])
Z([3,'https://p0.meituan.net/ingee/46afd1c0dd833845b77d521f5203c0b4450.png'])
Z([3,'onclose'])
Z([3,'_o _q _Fe _c _Q _R _Ad -P'])
Z([3,'https://p0.meituan.net/ingee/4dd0d294f2f072e90c095ebd208700c8528.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_19=true;
var x=['./fup-cashback/com-pgy-noticebar-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_19_1()
var xEF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
var fGF=function(hIF,cHF,oJF,gg){
var oLF=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-item',3],[],hIF,cHF,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,10,hIF,cHF,gg)){lMF.wxVkey=1
}
var aNF=_mz(z,'image',['class',11,'src',1],[],hIF,cHF,gg)
_(oLF,aNF)
lMF.wxXCkey=1
_(oJF,oLF)
return oJF
}
oFF.wxXCkey=4
_2z(z,2,fGF,e,s,gg,oFF,'item','index','id')
var tOF=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var ePF=_n('image')
_rz(z,ePF,'src',15,e,s,gg)
_(tOF,ePF)
_(xEF,tOF)
_(r,xEF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-noticebar-v3/index.wxml'] = [$gwx87_XC_19, './fup-cashback/com-pgy-noticebar-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-noticebar-v3/index.wxml'] = $gwx87_XC_19( './fup-cashback/com-pgy-noticebar-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-noticebar-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-noticebar-v3/index.js";define("fup-cashback/com-pgy-noticebar-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/toConsumableArray"),a=require("../js-utils/index"),n=a.jumpView,o=a.observerMV,s=a.unObserverMV,r=a.getEnv,u=a.getQueryUrlFrom,m=a.event,c=new(0,require("../js-pgyStatManage/index").CommonStatManager),l=u().from;Component({properties:{rewardType:{type:String},rewardConfig:{type:Object},notices:{type:Object,value:"",observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)&&this.handleAdData(t),this.handleMV())}}},data:{lists:[],originlist:[],current:0,animationData:{},contentY:"",orientation:"left",colorConfig:{}},methods:{handleAdData:function(t){if(0===t.code&&t.data&&t.data.adData){var a=(t.data.adData.length>1?[].concat(i(t.data.adData),[t.data.adData[0]]):t.data.adData).map((function(t,i,a){return e(e({},t),{},{_id:t.id+"-"+i,_index:i,_isLast:a.length>1&&i===a.length-1})}));this.setData({originlist:t.data.adData||[],lists:a||[],colorConfig:a&&a[0]?{color:a[0].contents.color,textColor:a[0].contents.textColor,buttonColor:a[0].contents.buttonColor}:{}}),c.init(t.data.adData,t.posId,l,t.data.comConfig,t.data.strategy,r()),this.startTimeInterval()}},onclose:function(){var t=this.data,i=t.current,a=t.lists,n=(t.originlist,a[i]);n&&(c.moduleCloseClick(n._index,{button_name:"关闭"}),c.moduleClick(n._index,e(e({},this.formatLx()),{},{button_name:"关闭"}),"b_fup_ljxj2zuj_mc",{},!1,!0)),this.stopTimeAnimate(),m.emit("notice:visible",!1)},onClick:function(t){var i=t.currentTarget.dataset,a=i.item;i.index,i.wxItem;a&&(a&&a.contents&&a.contents.url&&(c.moduleClick(a._index,e(e({},this.formatLx()),{},{button_name:"去查看"}),"b_fup_ljxj2zuj_mc",{},!1,!0),n(a.contents.url)))},formatLx:function(){return{promo_type:this.data.rewardConfig.tokenName}},handleMV:function(){var e=this;setTimeout((function(){e.data.originlist&&0!==e.data.originlist.length&&(t=o(e,".cashback-home-notice-content-swiper",(function(t){var i=t.dataset.item;i&&(i._isLast||c.moduleShow(i._index,e.formatLx(),{},"b_fup_ljxj2zuj_mv",!0))})))}),1e3)},stopTimeAnimate:function(){this.timeId&&(clearTimeout(this.timeId),this.timeId=null),this.resetTimeout&&(clearTimeout(this.resetTimeout),this.resetTimeout=null),this.delayTimeout&&(clearTimeout(this.delayTimeout),this.delayTimeout=null),this.marqueeResetTimeout&&(clearTimeout(this.marqueeResetTimeout),this.marqueeResetTimeout=null)},startTimeInterval:function(){var t=this;this.data.lists.length>1?(this.runMarquee(this.data.current),this.timeId&&clearTimeout(this.timeId),this.timeId=setTimeout((function(){t.startAnimate((function(){t.startTimeInterval()}))}),5e3)):1===this.data.lists.length&&this.runMarquee(this.data.current,(function(){t.startTimeInterval()}))},startAnimate:function(t){var e=this,i=this.data,a=i.current,n=i.lists,o=i.originlist,s=(a+1)%n.length;this.animate(".cashback-home-notice-content-swiper-content",[{translate:[0,62*-a+"rpx"],offset:0},{translate:[0,62*-s+"rpx"],offset:1}],500,(function(){e.setData({current:s}),s===o.length?(e.resetTimeout&&clearTimeout(e.resetTimeout),e.resetTimeout=setTimeout((function(){e.setData({current:0}),e.animate(".cashback-home-notice-content-swiper-content",[{translate:[0,0]}],0,(function(){e.runMarquee(0)}))}),100)):e.runMarquee(s),t&&t()}))},runMarquee:function(t,e){var i=this;this.delayTimeout&&clearTimeout(this.delayTimeout);var a=this.data.lists[t],n="#cashback-home-notice-content-text-".concat(a._id);this.clearAnimation(n),this.delayTimeout=setTimeout((function(){if(a&&a.contents){var t=a.contents.text?a.contents.text.length:0;t>24&&i.animate(n,[{translateX:0,offset:0},{translateX:24*-(t-24)+"rpx",offset:1}],3500,(function(){i.marqueeResetTimeout&&clearTimeout(i.marqueeResetTimeout),i.marqueeResetTimeout=setTimeout((function(){i.animate(n,[{translateX:0}],0),e&&e()}),2500)}))}}),500)},pageLifetimes:{show:function(){this.startTimeInterval()},hide:function(){this.stopTimeAnimate()}},detached:function(){s(t),this.stopTimeAnimate()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-noticebar-v3/index.js'});require("fup-cashback/com-pgy-noticebar-v3/index.js");$gwx87_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_20 || [];
function gz$gwx87_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldDisplay']])
Z([3,'_aa _s _Ab _n _hg _c _dd _X _fg'])
Z([3,'_n _ig _jg'])
Z([[6],[[7],[3,'rewardConfig']],[3,'pgyLogo']])
Z([3,'_T _Pd _n _kg _lg _Rd _c _dd _mg _X'])
Z([3,'_y'])
Z([3,'_ng _og _n'])
Z([3,'heightFix'])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'title']])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'subTitle']])
Z([3,'_n'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'img']])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'rulesInfo']])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'protocolInfo']])
Z([[2,'!'],[[7],[3,'check']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_20=true;
var x=['./fup-cashback/com-pgy-protocol-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_20_1()
var oRF=_v()
_(r,oRF)
if(_oz(z,0,e,s,gg)){oRF.wxVkey=1
var xSF=_n('view')
_rz(z,xSF,'class',1,e,s,gg)
var oTF=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(xSF,oTF)
var fUF=_n('view')
_rz(z,fUF,'class',4,e,s,gg)
var oXF=_n('view')
_rz(z,oXF,'class',5,e,s,gg)
var oZF=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(oXF,oZF)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,9,e,s,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
_(fUF,oXF)
var l1F=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(fUF,l1F)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,13,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,14,e,s,gg)){hWF.wxVkey=1
var a2F=_v()
_(hWF,a2F)
if(_oz(z,15,e,s,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
_(xSF,fUF)
_(oRF,xSF)
}
oRF.wxXCkey=1
oRF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-protocol-layer/index.wxml'] = [$gwx87_XC_20, './fup-cashback/com-pgy-protocol-layer/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-protocol-layer/index.wxml'] = $gwx87_XC_20( './fup-cashback/com-pgy-protocol-layer/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-protocol-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-protocol-layer/index.js";define("fup-cashback/com-pgy-protocol-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-utils/index"),a=e.toast,n=e.jumpView,i=e.getEnv,o=e.getQueryUrlFrom,s=e.event,r=require("../js-request/index"),c=r.getAdSDK,u=r.request,d=require("../js-owl/index").monitor,l=require("../js-const/index").SDK_AD_HOST,h=new(0,require("../js-pgyStatManage/index").CommonStatManager),p=o().from;Component({properties:{rewardConfig:{type:Object},options:{type:Object,value:{}}},data:{singleAdData:null,check:!1,shouldDisplay:!1},methods:{getAdData:function(){var t=this;c({posId:this.data.rewardConfig.pgyCoin,utmSource:p}).then((function(e){if(0===e.code&&e.data&&e.data.adData&&e.data.adData.length){var a=e.data,n=a.adData,o=a.comConfig,s=a.strategy;h.init(n,t.data.rewardConfig.pgyCoin,p,o,s,i()),t.handleAdData(n)}})).catch((function(t){d.reportAjaxError(t)}))},handleAdData:function(t){if(t&&t.length>0){var e=t[0];this.setData({shouldDisplay:!!e.contents,singleAdData:e}),this.handleMV()}},buttonStatus:function(){return this.data.singleAdData.contents.protocolInfo?this.data.check?1:2:0},handleReportData:function(){return{from:p,promo_type:this.data.rewardConfig.tokenName}},onClickRule:function(){var t=this.data.singleAdData.contents.protocolInfo.match(/href="([^"]*)"/);t&&t[1]?(console.log("找到的href属性值:",t[1]),n(t[1],1)):console.log("没有找到href属性")},onCheck:function(){var e=t(t({},this.handleReportData()),{},{operation_type:this.data.check?0:1});h.moduleClick(0,e,"b_fup_933ssop9_mc",{},!1),this.setData({check:!this.data.check})},closeAction:function(){this.setData({shouldDisplay:!1}),this.triggerEvent("closePGYModal")},close:function(){this.closeAction(),h.moduleCloseClick(0,this.handleReportData(),"b_fup_80kqj5wg_mc")},emitEvent:function(t,e){try{s.emit(t,e)}catch(t){}},buttonClick:function(){var e=this.data.singleAdData||{};if(!e.contents.protocolInfo||this.data.check){if(this.emitEvent("userTaskClick",{userId:e.userId,jumpTimestamp:Date.parse(new Date),campaignId:e.campaignId,posId:this.data.rewardConfig.pgyCoin,utm_source:e.utmSource,missionType:e.contents?e.contents.missionType:"",url:e.contents.url}),e.contents.url){var a=e;if(a&&a.contents&&a.contents.generalParametersMissionListData){var i=JSON.parse(a.contents.generalParametersMissionListData),o=i&&i[0];if(o&&2===o.joinType&&1===o.userMissionStatus){var s=o.missionId;return void this.accpectMission(s,a.contents.url)}}n(e.contents.url),this.setData({shouldDisplay:!1}),this.triggerEvent("closePGYModal")}h.moduleClick(0,t(t({},this.handleReportData()),{},{button_status:this.buttonStatus()}),"b_fup_karbumyv_mc",{},!0)}},accpectMission:function(t,e){var i=this;u("/mission/acceptMission",{missionId:t,utmSource:p},"post",{"content-type":"application/json"},l).then((function(t){t.code&&t.data&&[0,200].includes(t.code)&&[1,2].includes(t.data.status)?(n(e),i.setData({shouldDisplay:!1})):a("系统开小差啦，请稍后重试~")})).catch((function(){a("系统开小差啦，请稍后重试~")}))},handleMV:function(){if(this.data.singleAdData){var t=this.handleReportData();h.moduleShow(0,t,{},"b_fup_7idhpkw5_mv",!0)}}},attached:function(){this.getAdData()},pageLifetimes:{show:function(){var t=this;setTimeout((function(){t.handleMV()}),300)},hide:function(){}},detached:function(){}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-protocol-layer/index.js'});require("fup-cashback/com-pgy-protocol-layer/index.js");$gwx87_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_21 || [];
function gz$gwx87_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'singleAdData']],[[7],[3,'shouldDisplay']]])
Z([3,'onWrapperClick'])
Z([3,'_cb _db _k _m _l _n _o _eb'])
Z([3,'wrapper'])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'0']],[[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'2']]])
Z([3,'_jb _s _kb _fa _ga _lb _mb _W _y _nb -l'])
Z([3,'_fb _gb _s _hb _ib _ea'])
Z([3,'https://p0.meituan.net/travelcube/8894aec9f5b434d0474ca9771d3e5bf1169400.png'])
Z([3,'-m'])
Z([3,'_ob _n _pb'])
Z([3,'https://p0.meituan.net/ingee/874f4a1d1bfb031c3d8f4cbe7e648db513469.png'])
Z([3,'-q'])
Z([[7],[3,'rewardText']])
Z([[7],[3,'iconList']])
Z([[7],[3,'index']])
Z([3,'-o'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'agreement1']])
Z([3,'-v'])
Z([3,'toggleCheck'])
Z([3,'-x'])
Z([[7],[3,'checkIconUrl']])
Z(z[17])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'agreement2']])
Z([[2,'>'],[[7],[3,'blockDay']],[1,0]])
Z([[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'1']])
Z([3,'_s _jb _qb _rb _fa _lb _mb _sb _A _E'])
Z([3,''])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'titleImg']])
Z(z[24])
Z([[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'3']])
Z([3,'-D'])
Z(z[27])
Z([3,'pgyad-style3-wrapper-title-img'])
Z(z[28])
Z([3,'pgyad-style3-wrapper-content'])
Z([[7],[3,'style3Rewards']])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'count']])
Z(z[24])
Z([[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'4']])
Z([3,'_jb _s _sc _fa _ga _lb _mb _tc'])
Z(z[27])
Z([3,'https://p0.meituan.net/xyconsole/45079c0a8bef3acf4b73d29b2d8f2ff130124.png'])
Z([3,'_Dc _Ec _Fc _Gc _tc _y -M'])
Z(z[28])
Z(z[27])
Z(z[28])
Z([[7],[3,'style4Intros']])
Z(z[14])
Z(z[16])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[17])
Z(z[23])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_21=true;
var x=['./fup-cashback/com-pgy-protocolModal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_21_1()
var e4F=_v()
_(r,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_mz(z,'view',['bindtap',1,'class',1,'ref',2],[],e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,4,e,s,gg)){o6F.wxVkey=1
var x7F=_n('view')
_rz(z,x7F,'class',5,e,s,gg)
var o8F=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(x7F,o8F)
var f9F=_n('view')
_rz(z,f9F,'class',8,e,s,gg)
var oBG=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(f9F,oBG)
var cCG=_n('view')
_rz(z,cCG,'class',11,e,s,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,12,e,s,gg)){oDG.wxVkey=1
}
var lEG=_v()
_(cCG,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_mz(z,'image',['class',15,'src',1],[],eHG,tGG,gg)
_(bIG,xKG)
return bIG
}
lEG.wxXCkey=4
_2z(z,13,aFG,e,s,gg,lEG,'item','index','{{index}}')
oDG.wxXCkey=1
_(f9F,cCG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,17,e,s,gg)){c0F.wxVkey=1
var oLG=_n('view')
_rz(z,oLG,'class',18,e,s,gg)
var hOG=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var oPG=_n('image')
_rz(z,oPG,'src',21,e,s,gg)
_(hOG,oPG)
_(oLG,hOG)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,22,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,23,e,s,gg)){cNG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
_(c0F,oLG)
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,24,e,s,gg)){hAG.wxVkey=1
}
c0F.wxXCkey=1
c0F.wxXCkey=3
hAG.wxXCkey=1
_(x7F,f9F)
_(o6F,x7F)
}
else if(_oz(z,25,e,s,gg)){o6F.wxVkey=2
var cQG=_n('view')
_rz(z,cQG,'class',26,e,s,gg)
var lSG=_mz(z,'image',['alt',27,'src',1],[],e,s,gg)
_(cQG,lSG)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,29,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
_(o6F,cQG)
}
else if(_oz(z,30,e,s,gg)){o6F.wxVkey=3
var aTG=_n('view')
_rz(z,aTG,'class',31,e,s,gg)
var tUG=_mz(z,'image',['alt',32,'class',1,'src',2],[],e,s,gg)
_(aTG,tUG)
var eVG=_n('view')
_rz(z,eVG,'class',35,e,s,gg)
var oXG=_v()
_(eVG,oXG)
var xYG=function(f1G,oZG,c2G,gg){
var o4G=_v()
_(c2G,o4G)
if(_oz(z,38,f1G,oZG,gg)){o4G.wxVkey=1
}
o4G.wxXCkey=1
return c2G
}
oXG.wxXCkey=2
_2z(z,36,xYG,e,s,gg,oXG,'item','index','{{index}}')
var bWG=_v()
_(eVG,bWG)
if(_oz(z,39,e,s,gg)){bWG.wxVkey=1
}
bWG.wxXCkey=1
_(aTG,eVG)
_(o6F,aTG)
}
else if(_oz(z,40,e,s,gg)){o6F.wxVkey=4
var c5G=_n('view')
_rz(z,c5G,'class',41,e,s,gg)
var o6G=_mz(z,'image',['alt',42,'src',1],[],e,s,gg)
_(c5G,o6G)
var l7G=_n('view')
_rz(z,l7G,'class',44,e,s,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,45,e,s,gg)){a8G.wxVkey=1
var bAH=_mz(z,'image',['alt',46,'src',1],[],e,s,gg)
_(a8G,bAH)
}
var oBH=_v()
_(l7G,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_v()
_(cFH,oHH)
if(_oz(z,50,fEH,oDH,gg)){oHH.wxVkey=1
var cIH=_n('image')
_rz(z,cIH,'src',51,fEH,oDH,gg)
_(oHH,cIH)
}
oHH.wxXCkey=1
oHH.wxXCkey=3
return cFH
}
oBH.wxXCkey=4
_2z(z,48,xCH,e,s,gg,oBH,'item','index','{{index}}')
var t9G=_v()
_(l7G,t9G)
if(_oz(z,52,e,s,gg)){t9G.wxVkey=1
var oJH=_n('view')
_rz(z,oJH,'class',53,e,s,gg)
var tMH=_mz(z,'view',['bindtap',54,'class',1],[],e,s,gg)
var eNH=_n('image')
_rz(z,eNH,'src',56,e,s,gg)
_(tMH,eNH)
_(oJH,tMH)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,57,e,s,gg)){lKH.wxVkey=1
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,58,e,s,gg)){aLH.wxVkey=1
}
lKH.wxXCkey=1
aLH.wxXCkey=1
_(t9G,oJH)
}
var e0G=_v()
_(l7G,e0G)
if(_oz(z,59,e,s,gg)){e0G.wxVkey=1
}
a8G.wxXCkey=1
a8G.wxXCkey=3
t9G.wxXCkey=1
t9G.wxXCkey=3
e0G.wxXCkey=1
_(c5G,l7G)
_(o6F,c5G)
}
o6F.wxXCkey=1
o6F.wxXCkey=3
o6F.wxXCkey=3
o6F.wxXCkey=3
o6F.wxXCkey=3
_(e4F,b5F)
}
e4F.wxXCkey=1
e4F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-protocolModal-v3/index.wxml'] = [$gwx87_XC_21, './fup-cashback/com-pgy-protocolModal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-protocolModal-v3/index.wxml'] = $gwx87_XC_21( './fup-cashback/com-pgy-protocolModal-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-protocolModal-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-protocolModal-v3/index.js";define("fup-cashback/com-pgy-protocolModal-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-utils/index"),n=e.toast,a=e.jumpView,i=e.getEnv,o=e.getQueryUrlFrom,s=e.FormatDate,c=e.getStorage,r=e.setStorage,d=e.event,u=require("../js-request/index"),l=u.get,p=u.getAdSDK,h=u.request,m=require("../js-owl/index").monitor,g=require("../js-const/index").SDK_AD_HOST,f=new(0,require("../js-pgyStatManage/index").CommonStatManager),_=o().from;Component({properties:{options:{type:Object,value:{popTitleType:0}}},data:{singleAdData:null,check:!1,popupTitle:"完成任务领美团币",blockDay:0,rewardText:0,iconList:[],iconUrl:"https://p0.meituan.net/scarlett/f6b9a537606ebb128cd36551a7a0388c3070.png",checkIconUrl:"",shouldDisplay:!1},methods:{getAdData:function(){var t=this;p({posId:12252,utmSource:_}).then((function(e){if(0===e.code&&e.data&&e.data.adData&&e.data.adData.length){var n=e.data,a=n.adData,o=n.comConfig,s=n.strategy;f.init(a,12252,_,o,s,i()),t.handleAdData(a)}})).catch((function(t){m.reportAjaxError(t)}))},handleAdData:function(t){if(t&&t.length>0){var e=t[0],n=this.handleReportData(e),a=this.handleIconList(e),i=this.computeStyle3Rewards(e),o=this.computeStyle4Intros(e),s=!!(e&&e.contents&&e.contents.agreement1),c=this.computeHighlight(e);this.setData({popupTitle:e.contents.popupTitle&&e.contents.popupTitle.slice(0,8),blockDay:this.data.options&&this.data.options.blockDay||e&&e.blockDay,reportData:n,rewardText:n&&n.amount,iconList:a,iconUrl:e.contents.icon||"https://p0.meituan.net/scarlett/f6b9a537606ebb128cd36551a7a0388c3070.png",shouldDisplay:!0,singleAdData:e,checkIconUrl:this.data.check?"https://p0.meituan.net/scarlett/3ad1780a6402f05c741b2669c2b38e3d2459.png":"https://p0.meituan.net/scarlett/93a9c4466d004d42b6bc6bfc0bad94b62139.png",style3Rewards:i,style4Intros:o,hasAgreement:s,highlightText:c}),this.handlePGYModalCount(),this.handleMV()}},handlePGYModalCount:function(){var t=new Date,e=s(t,"yyyy-MM-dd"),n=c("popupCount");c("PGYModalTime")!==e?(r("popupCount",1),r("PGYModalTime",e)):r("popupCount",parseInt(n)+1)},handleReportData:function(e){var n=e.more||{},a=this.handleRewardText(e),o=c("popupCount");return o=null===o?0:o,t(t({},this.data.options.reportData),{},{display_name:e.contents&&e.contents.title,activity_id:n.activityId||e.id||-999,biz_id:n.bizId||e.contents.bizId||-999,product_id:n.bizId||e.contents.bizId||-999,config_id:n.configId||-999,activity_from:"jingwan",forward_url:e.contents&&e.contents.url,amount:a,env:i(),page_code:this.data.options.popTitleType||0,popupCount:o,extension:{page_code:this.data.options.popTitleType||0,popupCount:o},utm_source:e.utmSource||-999})},handleRewardText:function(t){var e=0,n=Number(t.contents.rewardValue);return e=(e=this.format(Number.isNaN(n)?0:n))?" ".concat(e,"元"):""},handleIconList:function(t){var e=t.contents;return[{icon:e.icon1,text:e.icon1Text},{icon:e.icon2,text:e.icon2Text},{icon:e.icon3,text:e.icon3Text}]},computeStyle3Rewards:function(t){var e=t.contents;return["first","second","third"].filter((function(t){return!!e["".concat(t,"RewardName")]})).map((function(t){var n=e["".concat(t,"RewardNumber")];return n=n&&!isNaN(+n)&&+n>1?n:"",{name:e["".concat(t,"RewardName")],value:e["".concat(t,"RewardValue")],unit:e["".concat(t,"RewardUnit")],count:n,type:e["".concat(t,"RewardType")]}}))},computeStyle4Intros:function(t){var e=t.contents;return["fisrt","second","third"].map((function(t){return{icon:e["".concat(t,"FunctionIcon")],title:e["".concat(t,"FunctionTitle")],subTitle:e["".concat(t,"FunctionSubTitle")]}}))},computeHighlight:function(t){try{var e=t.contents&&t.contents.rewardText||"",n=e.replace(/<span class="highlight-text">(([\s\S])*?)<\/span>/g,"##").split("##"),a=e.match(/<span class="highlight-text">(([\s\S])*?)<\/span>/g),i=[],o=0;return n.forEach((function(t,e){!t&&a[o]?i.push({text:a[o++].replace(/<span class="highlight-text">(([\s\S])*?)<\/span>/,"$1"),highlight:!0}):e<n.length&&n[e+1]&&a[o]?i=i.concat({text:t,highlight:!1},{text:a[o++].replace(/<span class="highlight-text">(([\s\S])*?)<\/span>/,"$1"),highlight:!0}):i.push({text:t,highlight:!1})})),i}catch(t){return[]}},close:function(){this.setData({shouldDisplay:!1}),this.triggerEvent("closePGYModal");var e=this.data.singleAdData||{},n=this.handleReportData(e);f.moduleCloseClick(0,t({landing_url:-999,product_id:n.biz_id,biz_id:n.biz_id,button_title:-999,page_version:2,module_type:e.contents.taskModalType||0},n))},emitEvent:function(t,e){try{d.emit(t,e)}catch(t){setTimeout((function(){throw t}),0)}},jump:function(){var e=this.data.singleAdData||{},i=this.handleReportData(e);if(!e.contents.agreement1||this.data.check){if(this.emitEvent("userTaskClick",{userId:e.userId,jumpTimestamp:Date.parse(new Date),campaignId:e.campaignId,posId:"12252",utm_source:e.utmSource,missionType:e.contents?e.contents.missionType:"",url:e.contents.url}),e.contents.url){var o=e;if(o&&o.contents&&o.contents.generalParametersMissionListData){var s=JSON.parse(o.contents.generalParametersMissionListData),c=s&&s[0];if(c&&2===c.joinType&&1===c.userMissionStatus){var r=c.missionId;return void this.accpectMission(r,o.contents.url)}}a(e.contents.url),this.setData({shouldDisplay:!1}),this.triggerEvent("closePGYModal")}f.moduleClick(0,t(t({},i),{},{product_id:i.biz_id,biz_id:i.biz_id,landing_url:i.forward_url,button_title:i.display_name,page_version:2,module_type:e.contents.taskModalType||0,pay_type:"-999",inherit_config_id:"-999"}),"b_fup_7np9uu56_mc",{},!1,!0)}else n("请阅读并同意相关协议")},accpectMission:function(t,e){var i=this;h("/mission/acceptMission",{missionId:t,utmSource:_},"post",{"content-type":"application/json"},g).then((function(t){t.code&&t.data&&[0,200].includes(t.code)&&[1,2].includes(t.data.status)?(a(e),i.setData({shouldDisplay:!1})):n("系统开小差啦，请稍后重试~")})).catch((function(){n("系统开小差啦，请稍后重试~")}))},jumpProtocol:function(t){var e=t.currentTarget.dataset.type,n={1:this.data.singleAdData.contents.agreementUrl1,2:this.data.singleAdData.contents.agreementUrl2};a(n[e])},toggleCheck:function(){this.setData({check:!this.data.check,checkIconUrl:this.data.check?"https://p0.meituan.net/scarlett/93a9c4466d004d42b6bc6bfc0bad94b62139.png":"https://p0.meituan.net/scarlett/3ad1780a6402f05c741b2669c2b38e3d2459.png"})},block:function(){var e=this;l("/popBlock",{blockDay:this.data.blockDay,type:"comp"},g).then((function(){n("已为您屏蔽该弹窗")}));var a=this.data.singleAdData||{},i=this.handleReportData(a);f.moduleClick(0,t(t({},i),{},{landing_url:i.forward_url,product_id:i.biz_id,biz_id:i.biz_id,button_title:"屏蔽按钮",page_version:2,module_type:a.contents.taskModalType||0,pay_type:"-999",inherit_config_id:"-999"}),"b_fup_ml09rihk_mc",{},!1,!0),setTimeout((function(){e.setData({shouldDisplay:!1}),e.triggerEvent("closePGYModal")}),1500)},format:function(t){return Number(t.toFixed(2))||0},listenTaskFinish:function(){},handleMV:function(){var e=this.data.singleAdData;if(e){var n=this.handleReportData(e),a=t(t({},n),{},{product_id:n.biz_id,biz_id:n.biz_id,landing_url:this.data.blockDay>0?-999:n.forward_url,button_title:this.data.blockDay>0?"屏蔽按钮":n.display_name,amount:this.data.rewardText,page_version:2,module_type:e.contents.taskModalType||0,inherit_config_id:"-999",pay_type:"-999"});f.moduleShow(0,a,{},"b_fup_7np9uu56_mv",!0)}}},created:function(){this.getAdData(),this.listenTaskFinish()},attached:function(){},ready:function(){},pageLifetimes:{show:function(){var t=this;setTimeout((function(){t.handleMV()}),300)},hide:function(){}},detached:function(){}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-protocolModal-v3/index.js'});require("fup-cashback/com-pgy-protocolModal-v3/index.js");$gwx87_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_22 || [];
function gz$gwx87_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'newData']],[3,'contents']],[3,'imgUrl']])
Z([3,'handleClick'])
Z([3,'_s _Kd _Ld _Md _Nd _c _Q -Y'])
Z([3,''])
Z(z[3])
Z([3,'square-campain'])
Z([3,'false'])
Z([3,'aspectFit'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_22=true;
var x=['./fup-cashback/com-pgy-square-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_22_1()
var oPH=_v()
_(r,oPH)
if(_oz(z,0,e,s,gg)){oPH.wxVkey=1
var xQH=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var oRH=_mz(z,'image',['binderror',3,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(xQH,oRH)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxml'] = [$gwx87_XC_22, './fup-cashback/com-pgy-square-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxml'] = $gwx87_XC_22( './fup-cashback/com-pgy-square-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-square-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-square-v3/index.js";define("fup-cashback/com-pgy-square-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../js-utils/index"),t=a.jumpView,e=a.getEnv,n=a.getQueryUrlFrom,i=new(0,require("../js-pgyStatManage/index").CommonStatManager),d=n().from;Component({properties:{square:{type:Object,value:"",observer:function(a,t){a&&(JSON.stringify(a)!==JSON.stringify(t)&&this.handleAdData(a),this.handleMV())}}},data:{newData:{}},methods:{handleAdData:function(a){if(0===a.code&&a.data&&a.data.adData){var t={};a.data.adData.length>0&&(t=a.data.adData[0]),this.setData({newData:t||{}}),i.init(a.data.adData,a.posId,d,a.data.comConfig,a.data.strategy,e())}},handleClick:function(){var a=this.data.newData&&this.data.newData.contents&&this.data.newData.contents.forwardUrl;if(a){var e=this.data.newData&&this.data.newData.contents||{};i.moduleClick(0,this.formatLx(e),"b_fup_feuclwno_mc",{},!0,!0),t(a)}},formatLx:function(a){var t=a.bizId||"-999";return{product_id:t,biz_id:t}},handleMV:function(){var a=this.data.newData&&this.data.newData.contents||{};0!==Object.keys(a).length&&i.moduleShow(0,this.formatLx(a),{},"b_fup_feuclwno_mv",!0)}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-square-v3/index.js'});require("fup-cashback/com-pgy-square-v3/index.js");$gwx87_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_23 || [];
function gz$gwx87_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
Z([3,'_lk _o _T'])
Z([3,'closeModal'])
Z([3,'_s _mk _Oe _Pe'])
Z([3,'https://p0.meituan.net/travelcube/4b19135e11307860d7bd447739a09236494.png'])
Z([3,'_nk'])
Z([3,'heightFix'])
Z([[6],[[7],[3,'summaryData']],[3,'overlayTitle']])
Z([[6],[[7],[3,'bannerData']],[3,'length']])
Z([[7],[3,'bannerData']])
Z([3,'id'])
Z([3,'onImgClick'])
Z([3,'pgy-components-info-banner'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[13])
Z(z[14])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'icon']])
Z([3,'_Sg _zc -ba'])
Z(z[17])
Z([3,'_Tg _c _dd _d _o _Ug _Vg _Wg _Xg -ca'])
Z([[6],[[7],[3,'item']],[3,'contents']])
Z(z[21])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'contents']],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'button']]])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'task-list-'],[[7],[3,'index']]]])
Z([3,'goAdUrl'])
Z([3,'_ok _Dk'])
Z([[6],[[7],[3,'summaryData']],[3,'imageDefault']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_23=true;
var x=['./fup-cashback/com-pgy-summary-modal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_23_1()
var cTH=_v()
_(r,cTH)
if(_oz(z,0,e,s,gg)){cTH.wxVkey=1
var hUH=_n('view')
_rz(z,hUH,'class',1,e,s,gg)
var cWH=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(hUH,cWH)
var oXH=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(hUH,oXH)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,8,e,s,gg)){oVH.wxVkey=1
var lYH=_v()
_(oVH,lYH)
var aZH=function(e2H,t1H,b3H,gg){
var x5H=_mz(z,'view',['bindtap',11,'class',1,'data-index',2,'data-item',3],[],e2H,t1H,gg)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,17,e2H,t1H,gg)){o6H.wxVkey=1
var c8H=_mz(z,'image',['class',18,'src',1],[],e2H,t1H,gg)
_(o6H,c8H)
}
var h9H=_n('view')
_rz(z,h9H,'class',20,e2H,t1H,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,21,e2H,t1H,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(h9H,cAI)
if(_oz(z,22,e2H,t1H,gg)){cAI.wxVkey=1
}
o0H.wxXCkey=1
cAI.wxXCkey=1
_(x5H,h9H)
var f7H=_v()
_(x5H,f7H)
if(_oz(z,23,e2H,t1H,gg)){f7H.wxVkey=1
var oBI=_v()
_(f7H,oBI)
if(_oz(z,24,e2H,t1H,gg)){oBI.wxVkey=1
}
oBI.wxXCkey=1
}
o6H.wxXCkey=1
o6H.wxXCkey=3
f7H.wxXCkey=1
_(b3H,x5H)
return b3H
}
lYH.wxXCkey=4
_2z(z,9,aZH,e,s,gg,lYH,'item','index','id')
}
else{oVH.wxVkey=2
var lCI=_mz(z,'image',['bindtap',25,'class',1,'src',2],[],e,s,gg)
_(oVH,lCI)
}
oVH.wxXCkey=1
oVH.wxXCkey=3
oVH.wxXCkey=3
_(cTH,hUH)
}
cTH.wxXCkey=1
cTH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-summary-modal-v3/index.wxml'] = [$gwx87_XC_23, './fup-cashback/com-pgy-summary-modal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-summary-modal-v3/index.wxml'] = $gwx87_XC_23( './fup-cashback/com-pgy-summary-modal-v3/index.wxml' );
	;__wxRoute = "fup-cashback/com-pgy-summary-modal-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-pgy-summary-modal-v3/index.js";define("fup-cashback/com-pgy-summary-modal-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/objectSpread2"),n=require("../../@babel/runtime/helpers/asyncToGenerator");require("../../@babel/runtime/helpers/Arrayincludes");var a,i=require("../js-utils/index"),r=i.jumpView,o=i.observerMV,s=i.unObserverMV,u=i.getEnv,c=i.toast,d=i.getQueryUrlFrom,m=i.event,l=require("../js-request/index"),f=l.getAdSDK,p=l.request,g=l.post,h=require("../js-const/index").SDK_AD_HOST,y=require("../js-pgyStatManage/index").CommonStatManager,b=require("../js-lx/index").lx,_=new y,v=d(),w=v.from;v.utmSource;Component({properties:{rewardConfig:{type:Object},tasklist:{type:Object,value:{},observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)&&this.handleAdData(t),this.infoBannerMV())}},currentPointerType:{type:String},configId:{type:String}},data:{bannerData:[],totalMoney:0,showModal:!1,summaryData:{}},ready:function(){this.listenTaskFinish(),this.properties.configId&&this.getSummaryData()},methods:{listenTaskFinish:function(){var t=this;m.on("taskFinish",(function(){t.getAdData()}))},handleAdData:function(t){if(0===t.code&&t.data&&t.data.adData){var e=t.data,n=e.adData,a=e.comConfig,i=e.strategy;_.init(n,this.data.rewardConfig.pgyTaskList,w,a,i,u()),this.setData({totalMoney:(n||[]).reduce((function(t,e){return t+Number(e&&e.contents&&e.contents.rewardValue||0)}),0),bannerData:n}),m.emit("taskListChange",{type:n.length})}},getAdData:function(){var t=this;f({posId:this.data.rewardConfig.pgyTaskList,utmSource:w}).then((function(e){t.handleAdData(e)}))},format:function(t){return Number(t.toFixed(2))||0},infoBannerMV:function(){var t=this;setTimeout((function(){a=o(t,".pgy-components-info-banner",(function(e){var n=e.dataset,a=n.index,i=n.item;_.moduleShow(a,t.formatLx(i,a),{},"b_fup_6fmcus3r_mv",!0)}))}),1e3)},formatLx:function(t,e){var n=t&&t.contents||{},a=t.more||{};return{display_name:n&&n.title,activity_id:a.activityId||t.id||-999,activity_from:"jingwan",config_id:a.configId||-999,biz_id:a.bizId||n.bizId||-999,amount:n.rewardValue?n.rewardValue:"",landing_url:n.url,forward_url:n.url,product_id:a.bizId||n.bizId||-999,index:e,page_version:2,extension:{amount:n.rewardValue?n.rewardValue:""},utm_source:t.utmSource||-999,promo_type:this.data.rewardConfig.tokenName,trigger_type:-999}},onImgClick:function(t){var e=t.currentTarget.dataset,n=e.item,a=e.index;if(n){if(m.emit("pointerChange","task-list-0"),this.emitEvent("userTaskClick",{userId:n.userId,jumpTimestamp:Date.parse(new Date),campaignId:n.campaignId,posId:this.data.rewardConfig.pgyTaskList,utm_source:n.utmSource,missionType:n.contents?n.contents.missionType:"",url:n.contents.url}),_.moduleClick(a,this.formatLx(n,a),"b_fup_6fmcus3r_mc",{},!0,!0),n&&n.contents&&n.contents.generalParametersMissionListData){var i=JSON.parse(n.contents.generalParametersMissionListData),o=i&&i[0];if(o&&2===o.joinType&&1===o.userMissionStatus){var s=o.missionId;return void this.accpectMission(s,n.contents.url)}}console.log("jumpview"+n.contents.url),r(n.contents.url)}},emitEvent:function(t,e){try{m.emit(t,e)}catch(t){setTimeout((function(){throw t}),0)}},accpectMission:function(t,e){p("/mission/acceptMission",{missionId:t,utmSource:w},"post",{"content-type":"application/json"},h).then((function(t){t.code&&t.data&&[0,200].includes(t.code)&&[1,2].includes(t.data.status)?r(e):c("系统开小差啦，请稍后重试~")})).catch((function(){c("系统开小差啦，请稍后重试~")}))},getSummaryData:function(){var a=this;return n(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,g("/conch/paybonus/summarypage",{configId:a.properties.configId,utmSource:w}).then((function(t){t.data&&(t.data.comment=t.data.comment.replace(/<span>/g,'<span style="color: #9B2600; font-weight:bold">'),a.setData({summaryData:t.data,showModal:!0}),m.emit("forbiddenPage",!0),b.mv("b_fup_28ghneo7_mv",e(e({},a.formatModalLx()),{},{type:a.data.bannerData.length?"任务卡片":"兜底状态"})))})).catch((function(t){console.log("获取周月总结数据失败"),console.log(t)}));case 2:case"end":return t.stop()}}),n)})))()},closeModal:function(){m.emit("forbiddenPage",!1),this.setData({showModal:!1})},formatModalLx:function(){return{biz_id:41,promo_type:this.data.rewardConfig.tokenName,config_id:this.properties.configId}},closeBtnClick:function(){b.mc("b_fup_y4ilhkjj_mc",this.formatModalLx()),this.closeModal()},goAdUrl:function(){b.mc("b_fup_a22jg7ey_mc",this.formatModalLx(),!0),r(this.data.summaryData.adUrl)},touchmove:function(){}},detached:function(){s(a)}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-pgy-summary-modal-v3/index.js'});require("fup-cashback/com-pgy-summary-modal-v3/index.js");$gwx87_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_24 || [];
function gz$gwx87_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'homeClick'])
Z([a,[3,'_fi _Bl -ia '],[[2,'?:'],[[7],[3,'isforbidden']],[1,'forbidden'],[1,'']]])
Z([[7],[3,'rewardType']])
Z([[7],[3,'currentPointerType']])
Z([[7],[3,'isNewVersion']])
Z([[7],[3,'notices']])
Z([[7],[3,'pigCoins']])
Z([[7],[3,'rewardConfig']])
Z(z[2])
Z([[7],[3,'square']])
Z([3,'cashback-diamond'])
Z([[7],[3,'diamond']])
Z(z[2])
Z([3,'cashback-infobannertabTask'])
Z(z[3])
Z(z[7])
Z(z[2])
Z([[7],[3,'tasklist']])
Z(z[2])
Z([3,'cashback-independentTask'])
Z(z[3])
Z([[7],[3,'independentTask']])
Z(z[7])
Z(z[2])
Z([3,'onChangeSubscribe'])
Z([3,'onDivideJoin'])
Z([3,'onDivideMultiplied'])
Z([3,'onDivideRecord'])
Z([3,'onDivideTip'])
Z([3,'onUnsubscribe'])
Z([[7],[3,'divideUpCard']])
Z(z[2])
Z([[7],[3,'subscribed']])
Z([3,'cashback-cube'])
Z([[7],[3,'cube']])
Z(z[2])
Z([[7],[3,'configId']])
Z(z[3])
Z(z[7])
Z(z[2])
Z(z[17])
Z(z[24])
Z([3,'onCloseUnsubscribe'])
Z([[7],[3,'unsubscribeModal']])
Z([[6],[[7],[3,'basicInfo']],[3,'visitDuration']])
Z([[7],[3,'basicInfo']])
Z([3,'onCloseTip'])
Z([[7],[3,'divideTip']])
Z([3,'onCloseRecord'])
Z([3,'onRecordJoin'])
Z([[7],[3,'divideUpCardStatus']])
Z([[7],[3,'divideRecord']])
Z([[7],[3,'divideJoinAd']])
Z(z[45])
Z([3,'onCloseJoin'])
Z([3,'onJoinDivideTask'])
Z([[7],[3,'divideSpaceId']])
Z(z[32])
Z([[7],[3,'joinVisible']])
Z([3,'onCloseJoinFail'])
Z([[7],[3,'joinFailVisible']])
Z([[7],[3,'divideTaskAds']])
Z(z[45])
Z([3,'onCloseDivideTask'])
Z([[7],[3,'divideTaskSpaceId']])
Z([[7],[3,'divideTaskType']])
Z([[7],[3,'divideTaskVisible']])
Z(z[45])
Z([3,'onCloseJoinMulSuccess'])
Z([[7],[3,'divideTaskNum']])
Z([[7],[3,'joinMulVisible']])
Z([3,'onCloseResult'])
Z([3,'onResultJoin'])
Z([[7],[3,'dividePopup']])
Z(z[50])
Z([[2,'==='],[[7],[3,'showPopupType']],[1,'fail']])
Z(z[71])
Z(z[72])
Z(z[73])
Z(z[50])
Z([[2,'==='],[[7],[3,'showPopupType']],[1,'success']])
Z([[7],[3,'showActivityCloseModal']])
Z([3,'handleBtnClick'])
Z([[7],[3,'activityStatusConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_24=true;
var x=['./fup-cashback/pages/index-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_24_1()
var tEI=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,2,e,s,gg)){eFI.wxVkey=1
var fKI=_mz(z,'com-home-pigcoins-v3',['currentPointerType',3,'isNewVersion',1,'notices',2,'pigCoins',3,'rewardConfig',4,'rewardType',5,'square',6],[],e,s,gg)
_(eFI,fKI)
}
var cLI=_mz(z,'com-pgy-diamond',['class',10,'diamond',1],[],e,s,gg)
_(tEI,cLI)
var bGI=_v()
_(tEI,bGI)
if(_oz(z,12,e,s,gg)){bGI.wxVkey=1
var hMI=_mz(z,'com-pgy-infobannertab-v3',['class',13,'currentPointerType',1,'rewardConfig',2,'rewardType',3,'tasklist',4],[],e,s,gg)
_(bGI,hMI)
}
var oHI=_v()
_(tEI,oHI)
if(_oz(z,18,e,s,gg)){oHI.wxVkey=1
var oNI=_mz(z,'com-pgy-independent-v3',['class',19,'currentPointerType',1,'independentTask',2,'rewardConfig',3,'rewardType',4],[],e,s,gg)
_(oHI,oNI)
}
var cOI=_mz(z,'com-divide-card',['bind:change-subscribe',24,'bind:join',1,'bind:multiplied',2,'bind:record',3,'bind:tip',4,'bind:unsubscribe',5,'info',6,'rewardType',7,'subscribed',8],[],e,s,gg)
_(tEI,cOI)
var oPI=_mz(z,'com-pgy-cube',['class',33,'cube',1],[],e,s,gg)
_(tEI,oPI)
var xII=_v()
_(tEI,xII)
if(_oz(z,35,e,s,gg)){xII.wxVkey=1
var lQI=_mz(z,'com-pgy-summary-modal-v3',['configId',36,'currentPointerType',1,'rewardConfig',2,'rewardType',3,'tasklist',4],[],e,s,gg)
_(xII,lQI)
}
var aRI=_mz(z,'com-divide-subscribe',['bind:change-subscribe',41,'bind:close',1,'visible',2,'visitDuration',3],[],e,s,gg)
_(tEI,aRI)
var tSI=_mz(z,'com-divide-tip',['basicInfo',45,'bind:close',1,'visible',2],[],e,s,gg)
_(tEI,tSI)
var eTI=_mz(z,'com-divide-record',['bind:close',48,'bind:join',1,'status',2,'visible',3],[],e,s,gg)
_(tEI,eTI)
var bUI=_mz(z,'com-divide-join',['ad',52,'basicInfo',1,'bind:close',2,'bind:join',3,'spaceId',4,'subscribed',5,'visible',6],[],e,s,gg)
_(tEI,bUI)
var oVI=_mz(z,'com-divide-joinfail',['bind:close',59,'visible',1],[],e,s,gg)
_(tEI,oVI)
var xWI=_mz(z,'com-divide-jointask',['ads',61,'basicInfo',1,'bind:close',2,'spaceId',3,'type',4,'visible',5],[],e,s,gg)
_(tEI,xWI)
var oXI=_mz(z,'com-divide-taskresult',['basicInfo',67,'bind:close',1,'mulnum',2,'visible',3],[],e,s,gg)
_(tEI,oXI)
var fYI=_mz(z,'com-divide-fail',['bind:close',71,'bind:join',1,'info',2,'status',3,'visible',4],[],e,s,gg)
_(tEI,fYI)
var cZI=_mz(z,'com-divide-success',['bind:close',76,'bind:join',1,'info',2,'status',3,'visible',4],[],e,s,gg)
_(tEI,cZI)
var h1I=_n('mt-daily-earn-coin-browse-task')
_(tEI,h1I)
var oJI=_v()
_(tEI,oJI)
if(_oz(z,81,e,s,gg)){oJI.wxVkey=1
var o2I=_mz(z,'com-modal',['bindbtnClick',82,'modalInfo',1],[],e,s,gg)
_(oJI,o2I)
}
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
oHI.wxXCkey=3
xII.wxXCkey=1
xII.wxXCkey=3
oJI.wxXCkey=1
oJI.wxXCkey=3
_(r,tEI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/pages/index-v3/index.wxml'] = [$gwx87_XC_24, './fup-cashback/pages/index-v3/index.wxml'];else __wxAppCode__['fup-cashback/pages/index-v3/index.wxml'] = $gwx87_XC_24( './fup-cashback/pages/index-v3/index.wxml' );
	;__wxRoute = "fup-cashback/pages/index-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/pages/index-v3/index.js";define("fup-cashback/pages/index-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../js-request/index"),o=n.get,r=n.post,d=n.request,c=n.finishOcrTask,u=n.checkDivideCondition,p=n.getDividePopup,l=n.updateSubscribeStatus,f=n.joinDivide,v=require("../../js-utils/index"),h=v.getCommonParams,T=v.toast,k=v.getStorage,g=v.setStorage,m=v.removeStorage,b=v.miniLogin,y=v.getQueryUrlFrom,C=v.getEnv,D=v.getQuery,w=v.loginUserInfo,I=v.toastError,S=v.redirectView,R=v.event,L=require("../../js-lx/index"),J=L.lx,P=L.INDEX_CID,A=require("../../js-owl/index").monitor,N=require("../../js-const/index").MARKETINGHOST,M=require("../../js-utils/index").getPgySdk;s({behaviors:[require("../../behavior/version")],data:{userInfo:{},adData:[],pigCoins:{},browseTaskUserInfo:null,taskFrom:"",isforbidden:!1,diamond:void 0,square:void 0,independentTask:void 0,cube:void 0,notices:void 0,tasklist:void 0,coinReady:!1,taskCardReady:!1,taskListReady:!1,haveCoins:!1,haveTaskCard:!1,haveTaskList:!1,currentPointerType:"init",configId:"",divideUpCard:void 0,dividePopup:void 0,showPopupType:"",unsubscribeModal:!1,divideTip:!1,divideRecord:!1,basicInfo:{},joinVisible:!1,divideJoinAd:void 0,divideSpaceId:"",joinFailVisible:!1,subscribed:!1,divideTaskAds:[],divideTaskType:void 0,divideTaskVisible:!1,divideTaskSpaceId:"",joinMulVisible:!1,divideTaskNum:0,divideUpCardStatus:"",anchor:"",divideStatus:"",divideJoin:"",showActivityCloseModal:!1,activityStatusConfig:{activityIsClose:0,title:"",desc:"",buttonText:"",buttonLink:""},isNewVersion:!1},onLoad:function(e){A.init(),A.reportPageLoad(),a.loadFontFace({family:"MEITUANTYPE-BOLD",source:"https://s3plus.meituan.net/v1/mss_e2691345b7624dda8ad025074373a9b3/fup-share/fonts/MeituanType-Bold-Num.TTF"}),a.loadFontFace({family:"MEITUANDIGITALTYPE-MEDIUM",source:"https://s3plus.meituan.net/v1/mss_e2691345b7624dda8ad025074373a9b3/fup-share/fonts/MeituanDigitalType-Medium.ttf"}),a.loadFontFace({family:"MEITUANTYPE-REGULAR",source:"https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:177679dd/MeituanType-Regular.ttf"}),m("fup-divide-task"),b(this.initPageHandler),this.setData({configId:e.layerConfig,anchor:e.anchor,divideStatus:e.divideStatus,divideJoin:e.divideJoin})},initPageHandler:function(){this.initTitlebar(),this.initRefresh(),this.listenTaskClick(),this.listenPointerChange()},onShow:function(){var e=this,t=getApp(),i=getCurrentPages(),a=i&&i.length>0&&i[i.length-1].options||{};t.globalData.caskbackPageFrom=a.from||"-999",t.globalData.caskbackUtmSource=a.utm_source||"-999",J.pv(P,{page_version:"2"}),b((function(){e.initData((function(){e.getPGYHomeData()})),e.judgeTasks()}))},onPullDownRefresh:function(){a.stopPullDownRefresh()},upgradeMiniApp:function(e,t){if(e){A.reportMetric("app_upgrade_total",1,t),a.showLoading({title:"应用更新中",mask:!0});var i=a.getUpdateManager();i.onUpdateReady((function(){a.hideLoading(),a.showModal({title:e.title,content:e.content,showCancel:!1,success:function(e){e.confirm&&(i.applyUpdate(),A.reportMetric("app_upgrade_success",1,t))}})})),i.onUpdateFailed((function(){A.reportMetric("app_upgrade_fail",1,t)})),i.onCheckForUpdate((function(e){e&&e.hasUpdate?console.warn("fup-cashback: app upgrade"):(A.reportMetric("app_upgrade_none",1,t),a.hideLoading())}))}},initData:function(s){var n=this;return i(e().mark((function i(){var o,d,c,u,p,l,f,v,T,k,g,m,b,C;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,h();case 3:return o=e.sent,d=r("/conch/paybonus/overviewV3",t(t({},o),{},{from:y().from,versionType:"new"})),c=r("/conch/paybonus/cycleCampaign",t(t({},o),{},{versionType:"new"})),e.next=8,Promise.all([d,c]);case 8:u=e.sent;try{f=u[1]||{},v=f.otherCampaigns,T=void 0===v?{}:v,p=JSON.parse(T.divideUpCard||"{}"),l=JSON.parse(T.dividePopup||"{}")}catch(e){console.error(e)}k={pigCoins:{overviewData:u[0],campainData:u[1]},divideUpCard:p,subscribed:"SUBSCRIBED"===p.subscribeStatus,divideUpCardStatus:p.cardList&&p.cardList[0]?p.cardList[0].status:"",dividePopup:l,showPopupType:l.dividedUpStatus||"",basicInfo:p.basicInfo||{},activityStatusConfig:u[0].data&&u[0].data.activityStatusConfig,showActivityCloseModal:u[0].data&&u[0].data.activityStatusConfig&&u[0].data.activityStatusConfig.activityIsClose},g=function(){var e=n.data,t=e.anchor,i=e.divideStatus,s=e.divideJoin;t&&a.createSelectorQuery().select("#"+t).boundingClientRect((function(e){console.error(e),setTimeout((function(){n.handleAutoDivideJoin(i,s),n.setData({anchor:"",divideJoin:""}),a.pageScrollTo({duration:300,scrollTop:e.top})}),100)})).exec()},m=u[0]||{},b=m.data,C=void 0===b?{}:b,k.isNewVersion=!!C.newVersion,n.updateRewardType(C.rewardType,k.isNewVersion),n.perfFMP?n.perfFMP(k,g):n.setData(k,g),A.reportTTI(),!C.upgradeInfo||C.activityStatusConfig&&C.activityStatusConfig.activityIsClose||n.upgradeMiniApp(C.upgradeInfo,{app:o.nb_app,version:o.nb_appversion,userId:o.userId}),e.next=26;break;case 20:e.prev=20,e.t0=e.catch(0),console.error(e.t0),n.setData({coinReady:!0}),n.startPointer(),n.updateRewardType();case 26:"function"==typeof s&&s();case 27:case"end":return e.stop()}}),i,null,[[0,20]])})))()},handleAutoDivideJoin:function(e,t){switch(e){case"un-join":"1"===t&&this.onDivideJoinType("auto");break;case"joined":this.onDivideMultiplied()}},listenTaskClick:function(){var e=this;R.on("userTaskClick",(function(t){e.handleAdClick(t)})),R.on("refreshOverview",(function(){e.initData()}))},startPointer:function(){var e=this;setTimeout((function(){var t=e.data,i=t.coinReady,a=t.taskCardReady,s=t.taskListReady,n=t.currentPointerType,o=t.haveCoins,r=t.haveTaskCard,d=t.haveTaskList;if(i&&a&&s&&"init"===n){var c="end";o?c="coin-item-0":d?c="task-list-0":r&&(c="task-card-0"),e.setData({currentPointerType:c})}}),0)},startNextPointer:function(e){var t=this;setTimeout((function(){var i=t.data,a=i.coinReady,s=i.taskCardReady,n=i.taskListReady,o=i.currentPointerType,r=(i.haveCoins,i.haveTaskCard),d=i.haveTaskList;if(a&&s&&n&&"init"!==o&&"end"!==o&&o===e){var c=o;switch(e){case"coin-item-0":c=d?"task-list-0":r?"task-card-0":"end";break;case"task-list-0":c=r?"task-card-0":"end";break;case"task-card-0":c="end"}t.setData({currentPointerType:c})}}),0)},listenPointerChange:function(){var e=this;R.on("bonusInit",(function(t){t.type?e.setData({coinReady:!0,haveCoins:!0}):e.setData({coinReady:!0,haveCoins:!1}),e.startPointer()})),R.on("taskCardChange",(function(t){e.setData({haveTaskCard:t.type})})),R.on("taskListChange",(function(t){e.setData({haveTaskList:t.type})})),R.on("pointerChange",(function(t){e.startNextPointer(t)}))},initTitlebar:function(){a.setNavigationBarTitle({title:"笔笔返"})},homeClick:function(){R.emit("homeclick",!1)},initRefresh:function(){var e=this;R.on("forbiddenPage",(function(t){e.setData({isforbidden:t})}))},judgeTasks:function(){this.otherTaskJudge(),this.walletViewTaskJudge(),this.browseTaskJudge(),this.ocrTaskJudge()},walletViewTaskJudge:function(){if(k("WALLET_VIEW")){var e={pageId:"bbf",productNo:"99994",utmSource:"",pageFrom:y().from,userAction:"browse",env:{}};this.jingwanReport(e),m("WALLET_VIEW","")}},jingwanReport:function(e){var t=this;d("/campaign/page/action/report",e,"POST",{"content-type":"application/json"},N).then((function(i){200===i.code?(console.log("report 200"),setTimeout((function(){t.getComplianceResult(1)}),500)):A.reportAjaxError({query:e,res:i},"鲸湾活动上报失败")})).catch((function(t){A.reportAjaxError({query:e,err:t},"鲸湾活动上报失败")}))},getComplianceResult:function(e){var t=this;try{var i=k("bbfCampaignId");if(!i)return;o("/campaign/batchGetUserCampaignMissions",{campaignIds:i},N).then((function(a){if(200===a.code&&a.data){var s=a.data.userCampaigns;if(!s.length||20!==s[0].campaignStatus)return m("bbfCampaignId"),void A.reportAjaxError(a,"鲸湾活动下线-"+i);if(!s[0].userCampaignMissions.length)return m("bbfCampaignId"),void A.reportAjaxError(a,"鲸湾活动异常-"+i);if(s[0].userCampaignMissions[0].reachedCount>0){m("bbfCampaignId");var n=k("fup-divide-task");n&&String(n.campaignId)===String(s[0].campaignId)?(t.handleDivideTaskSuccess(n),m("fup-divide-task")):T("任务已完成，可在"+t.data.rewardConfig.tokenName+"明细内查看"),t.initData(),R.emit("taskFinish",t.data.taskFrom)}else console.log("活动正常，未达标"),0===e?(console.log("无重试机会 ，获取余额"),m("bbfCampaignId"),t.getBalance()):(console.log("重试"),e--,console.log("count--后的值"+e),setTimeout((function(){t.getComplianceResult(e)}),500))}})).catch((function(e){A.reportAjaxError(e)})).finally((function(){}))}catch(e){A.reportJsError(e)}},getBalance:function(){var e=this;r("/conch/paybonus/balance",{rewardType:this.data.rewardType}).then((function(t){"success"===t.status&&e.setData({bonusBalance:t.data.bonusBalance})})).catch((function(e){A.reportAjaxError(e,"")}))},browseTaskJudge:function(){if(k("cashbackBrowseTaskLastLeaveTime")){var e=k("cashbackBrowseTaskLastLeaveTime")||0;if((new Date).getTime()-Number(e)>1e4)try{var t=this.data.browseTaskUserInfo;if(!t){var i=k("fup-cashback-browsetask");t=i?JSON.parse(i):{}}this.jingwanReport({pageId:"bbf",productNo:"99994",utmSource:t.utm_source||"",pageFrom:y().from,userAction:"externalBrowseAndReturn",env:t})}catch(e){A.reportJsError(e,"浏览任务校验异常")}else{var a="浏览时长不够哦，请前往继续浏览";T(a);var s=k("fup-divide-task");s&&0==s.type&&(m("fup-divide-task"),J.mv("b_fup_hby8t73l_mv",{display_name:a},{cid:"c_fup_t2jliton"}))}}m("cashbackBrowseTaskLastLeaveTime"),m("fup-cashback-browsetask"),this.setData({browseTaskUserInfo:null})},ocrTaskJudge:function(){var a=this,s=Number(k("NewCashbackOCRTaskLastLeaveTime")||0);if(s){var n=function(){m("NewCashbackOCRTaskLastLeaveTime"),m("NewCashbackOCRTaskLastInfo")};(new Date).getTime()-s<=("test"===C()?3e5:864e5)?h().then((function(e){return r("/conch/verify/queryVerifyStatus",t(t({},e),{},{certifyItem:3}))})).then(function(){var t=i(e().mark((function t(i){var s,o,r,d,u,p,l,f,v,h,T;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=(i||{}).result,"1"!==(o=String(s?s.status:""))){e.next=19;break}return e.prev=3,d=w(),u=d.userId,p=k("NewCashbackOCRTaskLastInfo"),l=p?JSON.parse(p):{},f=l.modeId,v=l.utmSource,e.next=10,c({userId:u,finishTime:Date.now(),utmSource:v,bizSerialNumber:u,modeId:f,pageFrom:"fup_bibifan_wxmini"});case 10:r=e.sent,e.next=15;break;case 13:e.prev=13,e.t0=e.catch(3);case 15:T=(h=r||{}).code,h.message,200===T&&(n(),setTimeout((function(){a.getPGYHomeData(),a.getComplianceResult(1)}),500)),e.next=20;break;case 19:"-1"===o&&n();case 20:case"end":return e.stop()}}),t,null,[[3,13]])})));return function(e){return t.apply(this,arguments)}}()).catch((function(){})):n()}},otherTaskJudge:function(){var e=this;k("cashbackBrowseTaskLastLeaveTime")||k("NewCashbackOCRTaskLastLeaveTime")||k("WALLET_VIEW")||setTimeout((function(){e.getBalance(),e.getComplianceResult(1)}),500)},handleAdClick:function(e){if(e)if(this.setData({taskFrom:e.posId||""}),e.campaignId&&g("bbfCampaignId",e.campaignId),e.missionType&&"VIEW"===e.missionType)this.setData({browseTaskUserInfo:e}),e.jumpTimestamp&&g("cashbackBrowseTaskLastLeaveTime",e.jumpTimestamp),g("fup-cashback-browsetask",JSON.stringify(e));else if(e.missionType&&"WALLET_VIEW"===e.missionType)g("WALLET_VIEW",!0);else if(e.missionType&&"NEWOCR"===e.missionType){g("NewCashbackOCRTaskLastLeaveTime",(new Date).getTime());var t=D(e.url),i=t.modeId,a=t.utm_source,s=t.utmSource;g("NewCashbackOCRTaskLastInfo",JSON.stringify({modeId:i||"",utmSource:a||s||""}))}},getPGYHomeData:function(){var e=this;M().then((function(t){var i=e.data.rewardConfig||{},a=i.pgyTaskList,s=i.pgyNotices,n=i.pgyCube,o=i.pgySquare,r=i.pgyDiamond,d=i.pgyIndependentTask;t.getPgyAdData({posId:[r,o,d,n,s,a],utmSource:y().from}).then((function(t){var i=t[r],c=t[o],u=t[d],p=t[n],l=t[a],f=t[s];e.setData({diamond:i,square:c,independentTask:u,cube:p,notices:f,tasklist:l,haveTaskCard:u.data&&u.data.adData&&u.data.adData.length,haveTaskList:l.data.adData.length,taskListReady:!0,taskCardReady:!0}),e.startPointer()})).catch((function(){e.setData({taskListReady:!0,taskCardReady:!0}),e.startPointer()}))})).catch((function(){e.setData({taskListReady:!0,taskCardReady:!0}),e.startPointer()}))},onUnsubscribe:function(){this.setData({unsubscribeModal:!0})},onChangeSubscribe:function(e){var t=this;l(e.detail).then((function(){t.setData({subscribed:1==e.detail.status,unsubscribeModal:!1})})).catch((function(){return I()}))},onCloseUnsubscribe:function(){this.setData({unsubscribeModal:!1})},onDivideTip:function(){this.setData({divideTip:!0})},onCloseTip:function(){this.setData({divideTip:!1})},onDivideRecord:function(){this.setData({divideRecord:!0})},onCloseRecord:function(){this.setData({divideRecord:!1})},onRecordJoin:function(){this.onDivideJoin(),this.onCloseRecord()},onResultJoin:function(){this.onDivideJoin(),this.onCloseResult()},onCloseResult:function(){this.setData({showPopupType:""})},onDivideJoin:function(){this.onDivideJoinType()},onDivideJoinType:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"click";u().then((function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("fail"!==i.status){var a=i.data||{},s=a.result,n=a.spaceMaterial;if("success"!==s)e.handleDivideTask(0);else if("auto"===t)e.onJoinDivideTask();else{var o=JSON.parse(n||"{}").spaceAdxDTO||{},r=o.spaceId,d=o.spaceHitAds,c=void 0===d?[]:d;e.setData({joinVisible:!0,divideJoinAd:c[0],divideSpaceId:r})}}else A.reportAjaxError(i,"报名瓜分校验失败")})).catch((function(){return I()}))},onJoinDivideTask:function(){var e=this;f().then((function(t){var i=t.status,a=t.data,s=void 0===a?{}:a,n=t.error,o=s.result,r=s.spaceMaterial;if("success"===i&&"success"===o){T("报名成功");var d=JSON.parse(r||"{}"),c=d.status,u=d.spaceAdxDTO,p=void 0===u?{}:u,l=p.spaceId,f=p.spaceHitAds,v=void 0===f?[]:f;e.onJoinSuccess({multiplied:"SUCCESS"===c&&v.length>0,type:1,spaceId:l,ads:v})}else I({1015:"正在报名中",1014:"活动太火爆了,请稍后重试",1013:"今天报名人数已满,先看看其它活动吧",1012:"前方施工,请稍后"}[n.code])})).catch((function(){I()}))},onDivideMultiplied:function(){this.handleDivideTask(1)},handleDivideTask:function(e){var t=this;p({type:e,needFilter:1}).then((function(i){var a=(i.data||{}).spaceMaterial,s=JSON.parse(a||"{}"),n=s.spaceAdxDTO||{},o=n.spaceHitAds,r=void 0===o?[]:o,d=n.spaceId;a&&"SUCCESS"===s.status&&0!==r.length?t.showTaskType(r,d,e):0===e?t.setData({joinFailVisible:!0}):I()})).catch((function(){return I()}))},showTaskType:function(e,t,i){this.setData({divideTaskAds:e,divideTaskSpaceId:t,divideTaskType:i,divideTaskVisible:!0})},handleDivideTaskSuccess:function(e){e&&(this.onCloseDivideTask(),0===e.type?this.onDivideJoin():1===e.type&&this.setData({joinMulVisible:!0,divideTaskNum:e.notifyNumber}))},onCloseDivideTask:function(){this.setData({divideTaskAds:[],divideTaskType:void 0,divideTaskSpaceId:"",divideTaskVisible:!1})},onCloseJoin:function(){this.setData({joinVisible:!1})},onJoinSuccess:function(e){this.setData({joinVisible:!1}),this.initData();var t=e.multiplied,i=e.ads,a=e.spaceId,s=e.type;t&&this.showTaskType(i,a,s)},onCloseJoinFail:function(){this.setData({joinFailVisible:!1})},onCloseJoinMulSuccess:function(){this.setData({joinMulVisible:!1,divideTaskNum:0})},handleBtnClick:function(){var e=(this.data.activityStatusConfig||{}).buttonLink;e?S(e):a.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'fup-cashback/pages/index-v3/index.js'});require("fup-cashback/pages/index-v3/index.js");